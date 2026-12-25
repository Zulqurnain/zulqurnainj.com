// Runs after "next build". Reads the finished pages in out/ and writes out/sw.js.
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT = "out";
const sha = (data) => createHash("sha256").update(data).digest("hex").slice(0, 16);

// The redirect to the Notes app and the page for unknown addresses are not kept.
const SKIP = [/^404\//, /^_not-found\//, /^notepad\//];

const pages = {};
const files = {};
const releases = new Set();

const documents = readdirSync(OUT, { recursive: true })
  .map((file) => file.replaceAll("\\", "/"))
  .filter((file) => /(^|\/)index\.html$/.test(file) && !SKIP.some((skip) => skip.test(file)))
  .sort();

for (const file of documents) {
  const html = readFileSync(join(OUT, file), "utf8");
  const release = html.match(/<meta name="release" content="([^"]+)"/)?.[1];
  if (!release) throw new Error(`${file} does not carry the name of the release`);
  releases.add(release);

  // Files for browsers without modules are not needed: those have no service worker either.
  const modern = html.replace(/<script[^>]*\snomodule[^>]*>/gi, "");
  const found = [...modern.matchAll(/(?:src|href)="(\/[^"?#]+)/g)].map((match) => decodeURI(match[1]));
  const present = [...new Set(found)].filter((path) => /\.\w+$/.test(path) && existsSync(join(OUT, path)));
  const needs = present.filter((path) => path.startsWith("/_next/static/"));
  // All pictures of the page, also those of the picture sliders that are not on screen yet.
  const pictures = [
    ...new Set([
      ...present.filter((path) => /\.(jpe?g|png|svg|webp)$/.test(path)),
      ...[...html.matchAll(/\/images\/[\w./-]+\.(?:jpe?g|png|svg|webp)/g)].map((match) => match[0]),
    ]),
  ].filter((path) => existsSync(join(OUT, path)));

  if (!needs.some((path) => path.endsWith(".css"))) throw new Error(`${file} has no style sheet`);
  pages[`/${file.replace(/index\.html$/, "")}`] = { needs, pictures };
  for (const picture of pictures) files[picture] = sha(readFileSync(join(OUT, picture)));
}

if (releases.size !== 1) throw new Error(`expected one release in out/, found ${releases.size}`);
for (const page of ["/", "/id/", "/offline/", "/id/offline/"]) {
  if (!pages[page]) throw new Error(`${page} is missing in out/`);
}

const [release] = releases;
const site = JSON.stringify({ pages, files });
const code = readFileSync("scripts/service-worker.js", "utf8");
const worker = code
  .replace('"__SITE__"', () => site)
  .replace("__RELEASE__", release)
  .replace("__BUILD__", sha(code + site));
if (worker.includes('"__')) throw new Error("a value in the service worker was not filled in");
writeFileSync(join(OUT, "sw.js"), worker);
console.log(`Service worker: release ${release}, ${Object.keys(pages).length} pages, ${Object.keys(files).length} pictures`);
