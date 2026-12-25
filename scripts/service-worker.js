/* Service worker of zulqurnainj.com. "npm run build" fills in the two values below and writes out/sw.js.
 *
 * - It answers only for the pages and files of this site that are in the list below. All other
 *   addresses, and everything that belongs to the assistant, go to the network as if it was not here.
 * - A page that was opened is kept together with its files, and opens from the device next time.
 * - Every release has a cache of its own. A new release first fetches the kept pages again,
 *   and only then takes over and deletes the old cache. Old and new are never mixed.
 */
const RELEASE = "__RELEASE__";
/** pages: address -> files it needs, and its pictures. files: address -> fingerprint of the content. */
const SITE = "__SITE__";

const CACHE = `site-${RELEASE}-__BUILD__`;
const OFFLINE = ["/offline/", "/id/offline/"];

/** Set when the server already has a newer release than this worker. The browser itself looks for the
 *  new worker when a page opens; asking for it from here as well can block the change. */
let outdated = false;

const store = () => caches.open(CACHE);

/** "/services", "/services/" and "/services/index.html" are the same page. */
function pageAt(pathname) {
  const page = `${pathname.replace(/\/index\.html$/, "").replace(/\/+$/, "")}/`;
  return Object.hasOwn(SITE.pages, page) ? page : null;
}

const isHashed = (pathname) => pathname.startsWith("/_next/static/");
const isOurFile = (pathname) => isHashed(pathname) || Object.hasOwn(SITE.files, pathname);

async function fingerprint(response) {
  const digest = await crypto.subtle.digest("SHA-256", await response.arrayBuffer());
  return Array.from(new Uint8Array(digest).slice(0, 8), (b) => b.toString(16).padStart(2, "0")).join("");
}

/** Keeps a file, but only when it belongs to this release. */
async function keepFile(cache, pathname, response) {
  if (response.status !== 200) return false;
  if (!isHashed(pathname) && (await fingerprint(response.clone())) !== SITE.files[pathname]) {
    return false;
  }
  await cache.put(pathname, response);
  return true;
}

async function fetchFile(cache, pathname) {
  if (await cache.match(pathname, { ignoreVary: true })) return true;
  if (await keepFile(cache, pathname, await fetch(pathname))) return true;
  if (isHashed(pathname)) return false;
  // The browser may still have had an older picture; ask the server.
  if (await keepFile(cache, pathname, await fetch(pathname, { cache: "no-cache" }))) return true;
  return false;
}

/** Keeps a page after all files it needs, so that a kept page is always complete. */
async function keepPage(cache, page, response) {
  if (response.status !== 200) return false;
  const html = await response.text();
  if (!html.includes(`<meta name="release" content="${RELEASE}"`)) {
    outdated = true;
    return false;
  }
  const kept = await Promise.all(SITE.pages[page].needs.map((file) => fetchFile(cache, file)));
  if (kept.includes(false)) return false;
  const headers = new Headers(response.headers);
  headers.delete("content-encoding");
  headers.delete("content-length");
  await cache.put(page, new Response(html, { status: 200, headers }));
  return true;
}

const fetchPage = (page) => fetch(page, { cache: "no-cache", credentials: "same-origin" });

async function keepPictures(cache, page) {
  if (navigator.connection?.saveData) return;
  for (const picture of SITE.pages[page].pictures) {
    if (outdated) return;
    if (await cache.match(picture, { ignoreVary: true })) continue;
    await fetchFile(cache, picture).catch(() => {});
    // One after another with a pause, so the server is not flooded.
    await new Promise((done) => setTimeout(done, 150));
  }
}

/** Takes the pictures that did not change from the older release. */
async function takeOverPictures(cache) {
  for (const name of await caches.keys()) {
    if (!name.startsWith("site-") || name === CACHE) continue;
    const old = await caches.open(name);
    for (const request of await old.keys()) {
      const { pathname } = new URL(request.url);
      if (!Object.hasOwn(SITE.files, pathname)) continue;
      const picture = await old.match(request, { ignoreVary: true });
      if (picture) await keepFile(cache, pathname, picture);
    }
  }
}

/** The pages an older release kept on this device. */
async function pagesKeptBefore() {
  const pages = new Set();
  for (const name of await caches.keys()) {
    if (!name.startsWith("site-") || name === CACHE) continue;
    for (const request of await (await caches.open(name)).keys()) {
      const page = pageAt(new URL(request.url).pathname);
      if (page) pages.add(page);
    }
  }
  return pages;
}

async function install() {
  const cache = await store();
  try {
    const pages = new Set([...OFFLINE, ...(await pagesKeptBefore())]);
    for (const page of pages) {
      // If one page is not there yet, nothing changes now and the browser tries again later.
      if (!(await keepPage(cache, page, await fetchPage(page)))) throw new Error(`not ready: ${page}`);
    }
    await takeOverPictures(cache).catch(() => {});
  } catch (error) {
    await caches.delete(CACHE);
    throw error;
  }
  await self.skipWaiting();
}

async function activate() {
  const old = (await caches.keys()).filter((name) => name.startsWith("site-") && name !== CACHE);
  await Promise.all(old.map((name) => caches.delete(name)));
  await self.clients.claim();
}

async function answerPage(event, page) {
  const cache = await store();
  const kept = await cache.match(page, { ignoreVary: true });
  if (kept) return kept;
  try {
    const response = await fetch(event.request.url, {
      cache: "no-cache",
      credentials: "same-origin",
      redirect: "manual",
    });
    if (response.status === 200) {
      const copies = [response.clone(), response.clone()];
      // Known before the page asks for its pictures: is this page newer than this worker?
      outdated = !(await copies[0].text()).includes(`<meta name="release" content="${RELEASE}"`);
      if (!outdated) event.waitUntil(keepPage(cache, page, copies[1]).catch(() => {}));
    }
    return response;
  } catch {
    const offline = page.startsWith("/id/") ? "/id/offline/" : "/offline/";
    return (await cache.match(offline, { ignoreVary: true })) ?? Response.error();
  }
}

async function answerFile(event, pathname) {
  const cache = await store();
  const kept = outdated && !isHashed(pathname) ? undefined : await cache.match(pathname, { ignoreVary: true });
  if (kept) return kept;
  const response = await fetch(event.request);
  if (response.type === "basic") {
    event.waitUntil(keepFile(cache, pathname, response.clone()).catch(() => {}));
  }
  return response;
}

self.addEventListener("install", (event) => event.waitUntil(install()));
self.addEventListener("activate", (event) => event.waitUntil(activate()));

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin || request.headers.has("range")) return;
  if (request.mode === "navigate") {
    const page = pageAt(url.pathname);
    if (page) event.respondWith(answerPage(event, page));
  } else if (isOurFile(url.pathname)) {
    event.respondWith(answerFile(event, url.pathname));
  }
});

// A page says that it was opened. This also keeps the very first page, which came before the worker.
self.addEventListener("message", (event) => {
  if (event.data?.type !== "visited" || !event.source?.url) return;
  const page = pageAt(new URL(event.source.url).pathname);
  if (!page) return;
  event.waitUntil(
    (async () => {
      const cache = await store();
      const kept = await cache.match(page, { ignoreVary: true });
      if (kept || (await keepPage(cache, page, await fetchPage(page)))) await keepPictures(cache, page);
    })().catch(() => {}),
  );
});
