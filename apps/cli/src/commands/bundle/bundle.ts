import { mkdir, readFile, rename, rm, stat, writeFile } from "node:fs/promises";
import { basename, dirname, isAbsolute, join, relative, resolve, sep } from "node:path";
import {
  closeSync,
  existsSync,
  openSync,
  realpathSync,
  writeSync,
} from "node:fs";

import { Zip, ZipPassThrough } from "fflate";

import { DEFAULT_IGNORE, createMatcher, walk, type WalkedFile } from "@emdzej/bimmerz-ignore";

export interface BundleOptions {
  /** Absolute path to the INPA install root. */
  input: string;
  /** Where the zip should land. Created (or overwritten). */
  output: string;
  /** Optional path to a user-supplied `.bimmerzignore`. */
  ignoreFile?: string;
  /** When `true`, skip the built-in default ignore patterns. */
  noDefaultIgnore?: boolean;
  /** When `true`, walk + match but don't write the zip. */
  dryRun?: boolean;
  /** Per-file callback for progress UI. */
  onProgress?: (event: BundleProgressEvent) => void;
}

export type BundleProgressEvent =
  | { kind: "kept"; file: WalkedFile }
  | { kind: "skipped"; absolutePath: string; reason: string };

export interface BundleSummary {
  filesKept: number;
  filesSkipped: number;
  bytesKept: number;
  /** Output path. `undefined` for `--dry-run`. */
  outputPath?: string;
}

/**
 * Walk the install, apply the ignore filter, stream survivors into a zip.
 *
 * Uses fflate's streaming Zip writer so we never hold the whole
 * archive in memory — important when bundling a 500 MB INPA tree.
 */
export async function bundle(options: BundleOptions): Promise<BundleSummary> {
  const input = resolve(options.input);
  if (!existsSync(input)) {
    throw new Error(`Input directory does not exist: ${input}`);
  }
  const inputStat = await stat(input);
  if (!inputStat.isDirectory()) {
    throw new Error(`Input is not a directory: ${input}`);
  }

  const patternSources = await loadPatternSources(input, options);
  const matcher = createMatcher(patternSources);

  const summary: BundleSummary = {
    filesKept: 0,
    filesSkipped: 0,
    bytesKept: 0,
    outputPath: options.dryRun ? undefined : resolve(options.output),
  };

  // When NOT dry-running we set up the streaming zip writer up-front
  // and stream each file's bytes through as we discover them. The
  // zip's central directory is flushed by `zip.end()` after the last
  // file is in.
  //
  // We use the **synchronous** fs API on a raw fd here, not the
  // promise-based `FileHandle.appendFile`. fflate's `ondata` fires
  // synchronously and immediately moves on to the next chunk — so a
  // fire-and-forget `appendFile().then()` chain races itself: writes
  // can interleave on the same fd, and the `close()` in the outer
  // `finally` can run before pending writes flush. The result is a
  // zip whose central directory references offsets that no longer
  // match the data, which fflate's importer silently truncates at the
  // first bad offset. `writeSync` blocks fflate's emission loop until
  // each chunk lands on disk, so ordering is preserved and close
  // happens only after the last write returns.
  //
  // The zip is written to a sibling temp file and renamed into place only
  // once it is complete. Writing straight to the output meant any failure
  // mid-walk left a truncated zip with no central directory at the real
  // path — indistinguishable from a good one until something tried to open it.
  const outputPath = summary.outputPath;
  const partialPath = outputPath
    ? join(dirname(outputPath), `.${basename(outputPath)}.${process.pid}.partial`)
    : undefined;
  // Both are skipped by the walk. Without that, `bimmerz bundle .` from inside
  // an install zipped its own half-written output (reproduced: the zip's only
  // entry was bimmerz-bundle.zip), and a previous run's zip was bundled into
  // the next.
  //
  // Compared as real paths relative to the input, not as absolute strings:
  // on macOS `/tmp` is `/private/tmp`, so `cd /tmp/x && bimmerz bundle /tmp/x`
  // resolves the input one way and the cwd-relative default output the other.
  const ownFiles = ownRelativePaths(input, [outputPath, partialPath]);

  let fd: number | null = null;
  let zip: Zip | null = null;
  if (!options.dryRun) {
    fd = openSync(partialPath!, "w");
    const writeFd = fd;
    zip = new Zip();
    zip.ondata = (err, chunk, final) => {
      if (err) throw err;
      if (chunk && chunk.length > 0) {
        writeSync(writeFd, chunk);
      }
      void final;
    };
  }

  const onSkip = (absolutePath: string, reason: string): void => {
    summary.filesSkipped++;
    options.onProgress?.({ kind: "skipped", absolutePath, reason });
  };

  let completed = false;
  try {
    for await (const file of walk(
      input,
      {
        shouldDescend: (relDir) => matcher.shouldDescend(relDir),
        shouldKeep: (relPath) => matcher.shouldKeep(relPath),
      },
      onSkip,
    )) {
      if (ownFiles.has(file.relativePath)) {
        onSkip(file.absolutePath, "bundle output");
        continue;
      }

      // Read *before* adding the entry. INPA holds files open on Windows, so
      // EBUSY/EACCES here is ordinary — and it used to abort the whole run with
      // the entry already added and the file already counted as kept. An
      // unreadable file is now skipped like any other the walker cannot use.
      let data: Uint8Array | null = null;
      if (zip) {
        try {
          data = await readFile(file.absolutePath);
        } catch (err) {
          const code = (err as NodeJS.ErrnoException).code ?? "read failed";
          onSkip(file.absolutePath, `unreadable (${code})`);
          continue;
        }
      }

      summary.filesKept++;
      summary.bytesKept += file.size;
      options.onProgress?.({ kind: "kept", file });

      if (zip && data) {
        // ZipPassThrough = store mode (no DEFLATE). INPA installs
        // are mostly already-compressed binaries (IPO + SGBD).
        // Trying to DEFLATE them again costs CPU for negligible
        // size gains; pass-through is faster and matches what
        // `fflate` recommends for that workload.
        const entry = new ZipPassThrough(file.relativePath);
        zip.add(entry);
        entry.push(data, true);
      }
    }

    if (zip) zip.end();
    completed = true;
  } finally {
    if (fd !== null) {
      try {
        closeSync(fd);
      } catch {
        /* best-effort — if close fails the writes already landed */
      }
    }
    if (partialPath && !completed) {
      // Never leave a half-written zip behind, at either path.
      await rm(partialPath, { force: true });
    }
  }

  if (partialPath && outputPath) {
    await rename(partialPath, outputPath);
  }
  return summary;
}

/**
 * Where `paths` sit inside `input`, as the walker's POSIX relative paths.
 * Paths outside the input — the usual case — contribute nothing.
 */
function ownRelativePaths(input: string, paths: (string | undefined)[]): Set<string> {
  const out = new Set<string>();
  const realInput = realpathSync(input);
  for (const p of paths) {
    if (!p) continue;
    let dir: string;
    try {
      dir = realpathSync(dirname(p));
    } catch {
      continue; // its directory does not exist, so it cannot be inside the walk
    }
    const rel = relative(realInput, join(dir, basename(p)));
    if (rel && !rel.startsWith("..") && !isAbsolute(rel)) out.add(rel.split(sep).join("/"));
  }
  return out;
}

/**
 * Write the default ignore patterns to disk as a starter template.
 * Refuses to overwrite an existing file unless `force` is set.
 */
export async function writeDefaultIgnore(
  path: string,
  force: boolean = false,
): Promise<void> {
  const target = resolve(path);
  if (!force && existsSync(target)) {
    throw new Error(
      `Refusing to overwrite existing file: ${target} (pass --force to replace)`,
    );
  }
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, DEFAULT_IGNORE, "utf-8");
}

async function loadPatternSources(
  input: string,
  options: BundleOptions,
): Promise<string[]> {
  const sources: string[] = [];
  if (!options.noDefaultIgnore) {
    sources.push(DEFAULT_IGNORE);
  }

  let userIgnorePath = options.ignoreFile;
  if (!userIgnorePath) {
    const candidate = resolve(input, ".bimmerzignore");
    if (existsSync(candidate)) userIgnorePath = candidate;
  }

  if (userIgnorePath) {
    if (!existsSync(userIgnorePath)) {
      throw new Error(`Ignore file not found: ${userIgnorePath}`);
    }
    const userContent = await readFile(userIgnorePath, "utf-8");
    sources.push(userContent);
  }

  return sources;
}
