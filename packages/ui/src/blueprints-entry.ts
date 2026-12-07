/**
 * `@emdzej/bimmerz-ui/blueprints`: the chassis outline drawings and the components that show them. A separate entry
 * because the drawings are 31 images (about 3 MB) that a bundler includes as soon as this module is imported: apps
 * that never show a drawing (a dongle build) import the main entry only and ship none of them.
 */
export { default as Blueprints } from "./Blueprints.svelte";
export { default as TileWatermark } from "./TileWatermark.svelte";
export { blueprintFor, blueprintUrl, BLUEPRINT_KEYS } from "./blueprints.js";
