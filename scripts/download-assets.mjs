#!/usr/bin/env node
// Downloads all visual assets from buymeacoffee.com homepage to public/.
// Uses Node 24 native fetch + fs/promises.

import { mkdir, writeFile, access } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");

const CDN = "https://cdn.buymeacoffee.com";

const IMAGES = [
  "/assets/img/homepage/images/creator_tile_1.png",
  "/assets/img/homepage/images/creator_tile_2.png",
  "/assets/img/homepage/images/creator_tile_3.png",
  "/assets/img/homepage/images/creator_tile_4.png",
  "/assets/img/homepage/images/creator_tile_5.png",
  "/assets/img/homepage/images/creator_tile_6_v1.png",
  "/assets/img/homepage/images/creator_thumbnail_1.png",
  "/assets/img/homepage/images/creator_thumbnail_2.png",
  "/assets/img/homepage/images/creator_thumbnail_3.png",
  "/assets/img/homepage/images/creator_thumbnail_4.png",
  "/assets/img/homepage/images/creator_thumbnail_5.png",
  "/assets/img/homepage/images/creator_thumbnail_6.png",
  "/assets/img/homepage/images/membership_banner_1.png",
  "/assets/img/homepage/images/membership_banner_2.png",
  "/assets/img/homepage/images/membership_banner_3.png",
  "/assets/img/homepage/images/creator_group_1.png",
  "/assets/img/homepage/images/membership_mobile_v8.png",
  "/assets/img/homepage/images/shops_mobile_v8.png",
  "/assets/img/homepage/images/posts_v8.png",
  "/assets/img/homepage/images/posts_mobile_v8.png",
];

const META = [
  { url: "https://cdn.buymeacoffee.com/assets/homepage/meta/home-page-og.png", out: "public/seo/og.png" },
];

async function exists(p) {
  try { await access(p); return true; } catch { return false; }
}

async function fetchBin(url, outPath) {
  const dest = join(ROOT, outPath);
  if (await exists(dest)) {
    process.stdout.write(`= ${outPath}\n`);
    return;
  }
  await mkdir(dirname(dest), { recursive: true });
  const res = await fetch(url, { headers: { "user-agent": "Mozilla/5.0 (clone-bot)" } });
  if (!res.ok) {
    process.stderr.write(`! ${url} -> ${res.status}\n`);
    return;
  }
  const buf = Buffer.from(await res.arrayBuffer());
  await writeFile(dest, buf);
  process.stdout.write(`+ ${outPath} (${buf.length}b)\n`);
}

async function batch(items, n = 4) {
  for (let i = 0; i < items.length; i += n) {
    await Promise.all(items.slice(i, i + n).map(([url, out]) => fetchBin(url, out)));
  }
}

const imageJobs = IMAGES.map((p) => [CDN + p, "public" + p.replace("/assets/img/homepage/images", "/images/bmac")]);
const metaJobs = META.map((m) => [m.url, m.out]);

await batch([...imageJobs, ...metaJobs]);

// Also fetch the Buy Me a Coffee logo SVG by extracting it from the homepage HTML
async function fetchLogo() {
  const out = join(ROOT, "public/svgs/bmac-logo.svg");
  if (await exists(out)) {
    process.stdout.write(`= public/svgs/bmac-logo.svg\n`);
    return;
  }
  const html = await (await fetch("https://buymeacoffee.com/", { headers: { "user-agent": "Mozilla/5.0" } })).text();
  // Find an svg with viewBox=0 0 175 30 (the logo)
  const m = html.match(/<svg[^>]*viewBox="0 0 175 30"[\s\S]*?<\/svg>/);
  if (!m) {
    process.stderr.write("! could not extract logo svg\n");
    return;
  }
  await mkdir(dirname(out), { recursive: true });
  await writeFile(out, m[0]);
  process.stdout.write("+ public/svgs/bmac-logo.svg\n");
}

await fetchLogo();

// Try to fetch favicon
try {
  const favRes = await fetch("https://buymeacoffee.com/favicon.ico");
  if (favRes.ok) {
    await mkdir(join(ROOT, "public/seo"), { recursive: true });
    await writeFile(join(ROOT, "public/seo/favicon.ico"), Buffer.from(await favRes.arrayBuffer()));
    process.stdout.write("+ public/seo/favicon.ico\n");
  }
} catch {}

console.log("done.");
