<script lang="ts">
  /**
   * Every component of the kit on one page, in the theme you pick, with the accent you pick. This is the reference
   * the apps are checked against: when a component changes, it changes here first.
   */
  import {
    AppHeader,
    Badge,
    Button,
    Card,
    Checkbox,
    Credit,
    Dialog,
    Field,
    FileDrop,
    Icon,
    IconButton,
    ICONS,
    Input,
    MenuItem,
    MenuSection,
    MStripe,
    Notice,
    Popover,
    Segmented,
    Select,
    SideNav,
    Spinner,
    Textarea,
    ThemeToggle,
    type IconName,
  } from "@emdzej/bimmerz-ui";
  import { Blueprints, TileWatermark, blueprintUrl, BLUEPRINT_KEYS } from "@emdzej/bimmerz-ui/blueprints";

  const ACCENTS = [
    { value: "blue", label: "Blue", rgb: "59 130 246", muted: "29 78 216" },
    { value: "m", label: "M blue", rgb: "28 105 212", muted: "0 38 100" },
    { value: "cyan", label: "Cyan", rgb: "6 182 212", muted: "14 116 144" },
    { value: "red", label: "M red", rgb: "196 30 58", muted: "136 19 40" },
  ];
  let accent = $state("blue");
  const a = $derived(ACCENTS.find((x) => x.value === accent)!);

  let place = $state("diagnose");
  let view = $state("list");
  let text = $state("");
  let url = $state("");
  let pick = $state("e46");
  let notes = $state("");
  let agree = $state(false);
  let file = $state<{ name: string; size: number } | null>(null);
  let dialog = $state(false);
  let menu = $state(false);
  let notice = $state(true);
  let section = $state("modules");
</script>

<div class="flex min-h-full flex-col" style="--accent: {a.rgb}; --accent-muted: {a.muted}">
  <MStripe />
  <AppHeader name="GALLERY" version="0.4.0" sourceUrl="https://github.com/emdzej/bimmerz-core">
    {#snippet logo()}<Icon name="toolbox" class="h-6 w-6 text-sky-500" />{/snippet}
    {#snippet nav()}
      <Segmented
        label="Places"
        size="md"
        value={place}
        options={["diagnose", "code", "flash", "tune"].map((p) => ({ value: p, label: p[0]!.toUpperCase() + p.slice(1), href: `#${p}` }))}
      />
    {/snippet}
    {#snippet actions()}
      <Segmented label="Accent" bind:value={accent} options={ACCENTS} />
      <Popover bind:open={menu}>
        {#snippet trigger({ open, toggle })}
          <IconButton label="Utilities" active={open} aria-haspopup="menu" aria-expanded={open} onclick={toggle}><Icon name="toolbox" /></IconButton>
        {/snippet}
        <MenuItem label="IPS editor" description="Write and compile INPA scripts" href="#ips" onclick={() => (menu = false)} />
        <MenuItem label="Data bundle builder" description="Merge installs into one minimal bundle" href="#bundle" onclick={() => (menu = false)} />
        <MenuSection title="More bimmerz tools" />
        <MenuItem label="xbusx" description="I/K-bus in the browser" href="https://example.invalid" external />
      </Popover>
      <IconButton label="Settings"><Icon name="settings" /></IconButton>
      <ThemeToggle />
      <IconButton label="Support"><Icon name="lifebuoy" /></IconButton>
    {/snippet}
  </AppHeader>

  <main class="mx-auto w-full max-w-5xl flex-1 space-y-10 px-6 py-8">
    <section class="space-y-3">
      <h2 class="text-lg font-semibold">Buttons</h2>
      <div class="flex flex-wrap items-center gap-2">
        <Button variant="primary">Connect</Button>
        <Button>Choose folder…</Button>
        <Button variant="ghost">Cancel</Button>
        <Button variant="danger">Write to the car</Button>
        <Button variant="primary" disabled>Disabled</Button>
        <Button variant="primary"><Spinner class="h-3.5 w-3.5" /> Reading…</Button>
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <Button size="sm" variant="primary">Apply</Button>
        <Button size="sm">Download .IPO</Button>
        <Button size="sm" variant="ghost">Reset</Button>
        <Button size="sm" variant="danger">Delete</Button>
        <Button size="sm" href="#link">A link</Button>
      </div>
    </section>

    <section class="space-y-3">
      <h2 class="text-lg font-semibold">Side navigation</h2>
      <div class="flex h-80 overflow-hidden rounded-xl border border-divider bg-base">
        <SideNav
          label="Flash"
          value={section}
          onchange={(id) => (section = id)}
          storageKey="bimmerz-gallery.sidenav"
          groups={[
            {
              title: "OEM flash",
              items: [
                { id: "modules", label: "Modules", icon: "folder" },
                { id: "plan", label: "Plan", icon: "file", detail: "7508292" },
                { id: "check", label: "Check", icon: "check", disabled: true, disabledReason: "Check: pick a module first" },
              ],
            },
            { title: "Low level", items: [{ id: "bootmode", label: "Bootmode", icon: "plug" }] },
          ]}
        />
        <main class="flex-1 p-6 text-sm text-muted">Section: <span class="font-mono text-foreground">{section}</span></main>
      </div>
    </section>

    <section class="space-y-3">
      <h2 class="text-lg font-semibold">Segmented</h2>
      <Segmented label="View" bind:value={view} options={[{ value: "list", label: "List" }, { value: "grid", label: "Tiles" }, { value: "raw", label: "Raw", disabled: true }]} />
    </section>

    <section class="space-y-3">
      <h2 class="text-lg font-semibold">Fields</h2>
      <div class="grid gap-4 sm:grid-cols-2">
        <Field label="Server" id="g-url" hint="The relay's address, with the port.">
          <Input id="g-url" type="url" placeholder="http://host:port/" bind:value={url} />
        </Field>
        <Field label="Chassis" id="g-pick">
          <Select id="g-pick" bind:value={pick}>
            {#each BLUEPRINT_KEYS as k (k)}<option value={k}>{k.toUpperCase()}</option>{/each}
          </Select>
        </Field>
        <Field label="Filter" id="g-q">
          <Input id="g-q" type="search" placeholder="Search scripts" bind:value={text} />
        </Field>
        <Field label="VIN" id="g-vin" error="A VIN has 17 characters.">
          <Input id="g-vin" mono value="WBAAL31" aria-invalid="true" />
        </Field>
        <Field label="Note" id="g-note" class="sm:col-span-2">
          <Textarea id="g-note" rows={3} placeholder="What happened?" bind:value={notes} />
        </Field>
        <Checkbox bind:checked={agree} hint="VIN-shaped strings are masked.">Attach the recent log</Checkbox>
        <div class="flex items-center gap-2">
          <Input size="sm" placeholder="0x1F00" mono class="w-28" />
          <Button size="sm">Jump</Button>
        </div>
      </div>
    </section>

    <section class="space-y-3">
      <h2 class="text-lg font-semibold">File drop</h2>
      <FileDrop
        accept=".bin,.ori"
        hint="512 KB"
        name={file?.name ?? null}
        size={file?.size ?? null}
        onfile={(f) => (file = { name: f.name, size: f.size })}
        onclear={() => (file = null)}
      />
    </section>

    <section class="space-y-3">
      <h2 class="text-lg font-semibold">Notices and badges</h2>
      {#if notice}
        <Notice tone="error" title="Can't read the ECU" ondismiss={() => (notice = false)}>
          No answer from address 0x12. Check the ignition is on, then try again.
          {#snippet actions()}<Button size="sm">Try again</Button>{/snippet}
        </Notice>
      {/if}
      <Notice tone="warning" data-testid="gallery-warning">The checksum doesn't match this file's version. It may be a different software level.</Notice>
      <Notice tone="info">Scripts come from <code>EC-APPS/INPA/SGDAT</code> in your data folder.</Notice>
      <Notice tone="success" title="Written">All 3 modules coded and verified.</Notice>
      <div class="flex flex-wrap gap-2">
        <Badge>neutral</Badge><Badge tone="accent">accent</Badge><Badge tone="success">connected</Badge><Badge tone="warning">ignition off</Badge><Badge
          tone="error">failed</Badge
        ><Badge mono>1.0.0</Badge>
      </div>
    </section>

    <section class="space-y-3">
      <h2 class="text-lg font-semibold">Cards and blueprints</h2>
      <div class="grid gap-3 sm:grid-cols-3">
        {#each ["E46", "E39", "F10"] as code (code)}
          <Card href="#{code}" padding="md" class="h-28">
            <TileWatermark src={blueprintUrl(code)} />
            <span class="relative block font-semibold">{code}</span>
            <span class="relative block text-xs text-faint">A tile with its drawing</span>
          </Card>
        {/each}
        <Card selected><span class="font-semibold">Selected</span><p class="text-xs text-faint">The chosen item of a list.</p></Card>
        <Card><span class="font-semibold">Static</span><p class="text-xs text-faint">A plain surface.</p></Card>
        <Card onclick={() => (dialog = true)}><span class="font-semibold">Open a dialog</span><p class="text-xs text-faint">A clickable card.</p></Card>
      </div>
      <div class="relative h-64 overflow-hidden rounded-xl border border-divider bg-base">
        <Blueprints />
        <p class="relative p-4 text-sm text-faint">The start-screen backdrop</p>
      </div>
    </section>

    <section class="space-y-3">
      <h2 class="text-lg font-semibold">Icons</h2>
      <div class="flex flex-wrap gap-3 text-muted">
        {#each Object.keys(ICONS) as n (n)}
          <span class="flex w-20 flex-col items-center gap-1 text-[11px]"><Icon name={n as IconName} class="h-5 w-5 text-foreground" />{n}</span>
        {/each}
      </div>
    </section>

    <section class="space-y-3">
      <h2 class="text-lg font-semibold">Type</h2>
      <p class="text-2xl font-semibold tracking-tight">Diagnose, code, flash, tune</p>
      <p class="text-sm text-muted">Body text is 13–14 px Inter. Secondary text is <span class="text-muted">muted</span>, hints are <span class="text-faint">faint</span>.</p>
      <p class="font-hex text-sm">0x1F00 00 3A FF 12 · 7 508 292 · 1430844</p>
      <p class="text-3xl font-bold"><span class="m-gradient-text">bimmerz</span></p>
    </section>
  </main>

  <footer class="border-t border-divider px-6 py-4"><Credit /></footer>
</div>

<Dialog bind:open={dialog} title="Write coding" description="Writes the new coding to the selected modules.">
  <p class="text-muted">This writes the new coding to 3 modules. The car must stay on until it finishes.</p>
  {#snippet footer()}
    <Button variant="ghost" onclick={() => (dialog = false)}>Cancel</Button>
    <Button variant="primary" onclick={() => (dialog = false)}>Write</Button>
  {/snippet}
</Dialog>
