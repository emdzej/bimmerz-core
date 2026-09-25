#!/usr/bin/env node
/**
 * Every package in this workspace shares one version, the root's.
 *
 * Checked rather than trusted: a single forgotten package.json is enough to
 * publish a set that does not agree with itself, and npm versions cannot be
 * taken back. `pnpm -r publish` would ship the stragglers under whatever
 * version they happen to carry.
 *
 *   node scripts/check-versions.mjs            all packages agree with the root
 *   node scripts/check-versions.mjs 0.3.0      ...and the root is 0.3.0
 *   node scripts/check-versions.mjs v0.3.0     a leading `v` is ignored
 */
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

// fileURLToPath, not `.pathname`: the latter keeps `%20` and a leading `/C:`.
const root = fileURLToPath(new URL("..", import.meta.url));
const read = (dir) => JSON.parse(readFileSync(join(root, dir, "package.json"), "utf8"));

// An empty argument counts as none, so a workflow can pass a tag that is
// absent on a manual run without special-casing it.
const tag = process.argv[2]?.replace(/^v/, "") || undefined;
const expected = tag ?? read(".").version;
const dirs = ["."];
for (const group of ["packages", "apps"]) {
  for (const name of readdirSync(join(root, group))) {
    if (existsSync(join(root, group, name, "package.json"))) dirs.push(`${group}/${name}`);
  }
}

let bad = 0;
for (const dir of dirs) {
  const { name, version } = read(dir);
  if (version !== expected) {
    console.error(`${dir}/package.json: ${name}@${version}, expected ${expected}`);
    bad++;
  }
}
if (bad > 0) {
  console.error(`\n${bad} of ${dirs.length} package.json files disagree.`);
  process.exit(1);
}
console.log(`all ${dirs.length} package.json files agree on ${expected}`);
