// Checks the finished files in out/. Run "npm run build" first.
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";

const BASE = "https://zulqurnainj.com";
const PAGES = ["/", "/services", "/services/ai-employee", "/services/mobile-developer", "/services/web-developer", "/projects", "/saas", "/on-device"];
const inLanguage = (locale, page) => (locale === "en" ? page : page === "/" ? "/id" : `/id${page}`);
const read = (path) => readFileSync(`out${path}`, "utf8");
const html = (address) => read(`${address === "/" ? "" : address}/index.html`);
const decode = (text) => text.replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
const body = (document) => document.slice(document.indexOf("<body")).replace(/<script[\s\S]*?<\/script>/g, "");
const texts = (document) => body(document).split(/<[^>]*>/).map((text) => decode(text).trim()).filter(Boolean);
const attribute = (document, pattern) => decode(document.match(pattern)?.[1] ?? "");

test("every page exists in both languages, with its own title, description and addresses", () => {
  for (const page of PAGES) {
    const seen = [];
    for (const locale of ["en", "id"]) {
      const document = html(inLanguage(locale, page));
      const slash = (address) => `${BASE}${address === "/" ? "" : address}/`;
      assert.match(document, new RegExp(`<html lang="${locale}"`), `${locale} ${page}`);
      assert.ok(document.includes(`rel="canonical" href="${slash(inLanguage(locale, page))}"`), `canonical ${locale} ${page}`);
      for (const [hreflang, address] of [["en", page], ["id", inLanguage("id", page)], ["x-default", page]]) {
        assert.ok(document.includes(`hrefLang="${hreflang}" href="${slash(address)}"`), `hreflang ${hreflang} on ${locale} ${page}`);
      }
      seen.push([attribute(document, /<title>([^<]*)/), attribute(document, /name="description" content="([^"]*)/)]);
    }
    assert.notEqual(seen[0][1], seen[1][1], `the description of ${page} is the same in both languages`);
    assert.ok(seen.flat().every((text) => text.length > 3));
  }
});

test("the sitemap has all pages, the old addresses are unchanged", () => {
  const sitemap = read("/sitemap.xml");
  for (const page of PAGES) {
    for (const locale of ["en", "id"]) {
      const address = inLanguage(locale, page);
      assert.ok(sitemap.includes(`<loc>${BASE}${address === "/" ? "" : address}</loc>`), address);
    }
  }
  assert.equal(sitemap.match(/<url>/g).length, PAGES.length * 2);
});

// These read the same in both languages: names, technologies and words Indonesian took from English.
const SAME = new Set(
  `Zulqurnain Haider|English|Bahasa Indonesia|SaaS|Linktree|llms.txt|Email|WhatsApp|Telegram|Discord|LinkedIn|GitHub|Instagram|Facebook
Medium|StackExchange|zulqurnainjj@gmail.com|Senior Full Stack Developer (Gen AI)|AI Employee|Mobile Developer|Web Developer|AI × Mobile
Starter|Growth|Full Team|Tech stack|Cold start|50–200 ms|Fintech|EdTech|EdTech SaaS|AI / CRM|Enterprise / B2B|E-commerce|Email — SendGrid / Resend
Frontend|Backend|DevOps|Data|AI|AI/RAG|iOS|v|LLM|ms|n_gpu_layers: 99|src/llm/OnDeviceLLM.ts|LOOM_SCRIPT.md|Next.js, Go, Python, AI
github.com/Zulqurnain/on-device-llm-rn|zulqurnainj.com/on-device|linkedin.com/in/zulqurnainj|← Zulqurnain Haider|llmizeOFF
Chrome Web Store|App Store|Google Play|Chrome Store`.split(/[|\n]/),
);

test("no English text is left on the Indonesian pages", () => {
  // The names and tools of projects and skills stay as they are in the code.
  const code = ["views", "components"]
    .flatMap((folder) => readdirSync(`src/${folder}`).map((file) => readFileSync(`src/${folder}/${file}`, "utf8")))
    .join("\n");
  const names = new Set();
  for (const [, value] of code.matchAll(/\b(?:name|label|stack|platform): "([^"]*)"/g)) names.add(value);
  for (const [, list] of code.matchAll(/\btools: \[([^\]]*)\]/g)) for (const [, value] of list.matchAll(/"([^"]*)"/g)) names.add(value);
  for (const [, list] of code.matchAll(/\{\[([^\]]*)\]\.map/g)) for (const [, value] of list.matchAll(/"([^"]*)"/g)) names.add(value);

  const translated = new Set(
    readdirSync("src/i18n/id").flatMap((file) =>
      [...readFileSync(`src/i18n/id/${file}`, "utf8").matchAll(/^ {2}"((?:[^"\\]|\\.)*)":/gm)].map((match) => match[1]),
    ),
  );
  const left = [];
  for (const page of PAGES) {
    const english = new Set(texts(html(page)));
    for (const text of new Set(texts(html(inLanguage("id", page))))) {
      if (!english.has(text) || !/\p{L}/u.test(text) || SAME.has(text) || translated.has(text) || names.has(text)) continue;
      left.push(`${page}: ${text}`);
    }
  }
  assert.deepEqual(left, []);

  // The cards of the services page are closed at first, so their text is not in the file.
  const cards = readFileSync("src/components/ServicesList.tsx", "utf8");
  for (const [, , text] of cards.matchAll(/\b(title|badge|tagline|summary|desc|cta):\s*"([^"]*)"/g)) {
    assert.ok(translated.has(text) || SAME.has(text) || /^(React Native|Flutter|Cloud & DevOps)$/.test(text), `no Indonesian text for: ${text}`);
  }
});

test("every Indonesian text belongs to an English text in the code", () => {
  const code = ["src/views", "src/components", "src/lib", "src/app"]
    .flatMap((folder) => readdirSync(folder, { recursive: true }).filter((file) => /\.tsx?$/.test(file)).map((file) => readFileSync(`${folder}/${file}`, "utf8")))
    .join("\n");
  for (const file of readdirSync("src/i18n/id")) {
    for (const [, key] of readFileSync(`src/i18n/id/${file}`, "utf8").matchAll(/^ {2}("(?:[^"\\]|\\.)*"):/gm)) {
      assert.ok(code.includes(key), `${file}: ${key} is not used`);
    }
  }
});

test("internal links on Indonesian pages stay Indonesian and lead somewhere", () => {
  for (const page of PAGES) {
    for (const locale of ["en", "id"]) {
      for (const [tag, href] of body(html(inLanguage(locale, page))).matchAll(/<a [^>]*?href="(\/[^"]*)"[^>]*>/g)) {
        const target = `out${href}`;
        assert.ok(existsSync(target), `${href} on ${inLanguage(locale, page)}`);
        if (!tag.includes("hrefLang")) assert.equal(/^\/id(\/|$)/.test(href), locale === "id", `${href} on ${inLanguage(locale, page)}`);
      }
    }
  }
});

test("the copies for AI tools exist in both languages", () => {
  for (const page of PAGES) {
    const [english, indonesian] = [page, inLanguage("id", page)].map((address) => read(`${address === "/" ? "" : address}/index.md`));
    assert.notEqual(english, indonesian);
    const links = (text) => [...text.matchAll(/https:\/\/[^\s)|]+/g)].map((match) => match[0]).sort();
    assert.deepEqual(links(indonesian), links(english), `the links in the copy of ${page}`);
    for (const [, href] of indonesian.matchAll(/\]\((\/[^)]*)\)/g)) assert.ok(existsSync(`out${href}`) && href.startsWith("/id"), href);
  }
  assert.match(read("/id/llms.txt"), /zulqurnainj\.com\/id\/services/);
});

test("no signs between words in headings and labels", () => {
  for (const page of PAGES.flatMap((page) => [page, inLanguage("id", page)])) {
    assert.doesNotMatch(texts(html(page)).join("\n"), /[·•●]/, page);
  }
});

test("it can be saved to a Home Screen in both languages", () => {
  for (const [address, start] of [["/", "/"], ["/id", "/id/"]]) {
    const document = html(address);
    const manifest = JSON.parse(read(document.match(/rel="manifest" href="([^"]+)"/)[1]));
    assert.equal(manifest.display, "standalone");
    assert.equal(manifest.start_url, start);
    for (const icon of manifest.icons) assert.ok(existsSync(`out${icon.src}`));
    assert.match(document, /name="apple-mobile-web-app-capable" content="yes"/);
    assert.match(document, /rel="apple-touch-icon"/);
  }
});

test("the service worker belongs to this release and leaves other apps alone", () => {
  const worker = read("/sw.js");
  const release = html("/").match(/<meta name="release" content="([^"]+)"/)[1];
  assert.ok(worker.includes(`const RELEASE = "${release}"`));
  const site = JSON.parse(worker.match(/^const SITE = (.*);$/m)[1]);
  assert.deepEqual(Object.keys(site.pages).sort(), [...PAGES, "/offline"].flatMap((page) => [page, inLanguage("id", page)]).map((page) => (page === "/" ? "/" : `${page}/`)).sort());
  for (const path of [...Object.keys(site.files), ...Object.values(site.pages).flatMap((page) => page.needs)]) {
    assert.ok(existsSync(`out${path}`), path);
    assert.doesNotMatch(path, /^\/assistant/);
  }
});
