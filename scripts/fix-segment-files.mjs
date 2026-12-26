/**
 * Runs after `next build` (see "postbuild" in package.json).
 *
 * Next.js names its prefetch files by replacing "/" with "." in the segment
 * path (next/dist/export/index.js). On Windows that path uses "\", so nothing
 * is replaced and the export contains folders:
 *   en/tickets/__next.$d$locale/tickets/__PAGE__.txt
 * while the browser requests:
 *   en/tickets/__next.$d$locale.tickets.__PAGE__.txt   -> 404
 * This moves each file to the requested name. On macOS/Linux, or once Next.js
 * fixes this, there are no such folders and it does nothing.
 */
import { existsSync } from "node:fs";
import { readdir, rename, rm } from "node:fs/promises";
import { dirname, join, relative, sep } from "node:path";

const OUT_DIR = "out";
let moved = 0;

async function flatten(segmentDir) {
  const entries = await readdir(segmentDir, { recursive: true, withFileTypes: true });
  for (const entry of entries) {
    if (!entry.isFile()) continue;
    const from = join(entry.parentPath, entry.name);
    const parent = dirname(segmentDir);
    const to = join(parent, relative(parent, from).split(sep).join("."));
    if (existsSync(to)) throw new Error(`Refusing to overwrite ${to}`);
    await rename(from, to);
    moved++;
  }
  await rm(segmentDir, { recursive: true }); // only empty folders are left
}

async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const path = join(dir, entry.name);
    if (entry.name.startsWith("__next.")) await flatten(path);
    else await walk(path);
  }
}

await walk(OUT_DIR);
console.log(`[fix-segment-files] ${moved} prefetch files renamed`);
