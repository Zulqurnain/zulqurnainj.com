// Opens the finished site in real browsers. Run "npm run build" first.
// Chromium is needed; WebKit (the engine of the iPhone) is used too when it is installed:
//   npx playwright install chromium webkit
import assert from "node:assert/strict";
import { cpSync, mkdtempSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, before, describe, test } from "node:test";
import { chromium, webkit } from "playwright";
import { lowContrast } from "./contrast.mjs";
import { startServer } from "./server.mjs";

const PAGES = ["/", "/services", "/services/ai-employee", "/services/mobile-developer", "/services/web-developer", "/projects", "/saas", "/on-device"];
const OTHER = ["/offline", "/no-such-page"];
const both = (pages) => pages.flatMap((page) => [page, page === "/" ? "/id" : `/id${page}`]);
const PHONE = { viewport: { width: 390, height: 844 } };
const STILL = ".animate-in{animation:none!important;opacity:1!important}*{transition:none!important}";

/** Asks again until the answer is yes. The page may open again meanwhile. */
async function until(question) {
  for (const end = Date.now() + 8000; Date.now() < end; await new Promise((done) => setTimeout(done, 50))) {
    if (await question().catch(() => false)) return;
  }
  throw new Error(`still not true after 8 seconds: ${question}`);
}

const engines = [["Chromium", chromium]];
try {
  await (await webkit.launch()).close();
  engines.push(["WebKit", webkit]);
} catch {
  console.log("# WebKit is not installed here, so only Chromium is used");
}

for (const [name, engine] of engines) {
  describe(name, { concurrency: 4, timeout: 90_000 }, () => {
    let browser;
    before(async () => { 
      // Pictures from other sites are not loaded, so the tests do not depend on them.
      browser = await engine.launch(name === "Chromium" ? { args: ["--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE localhost, EXCLUDE 127.0.0.1"] } : {});
    });
    after(() => browser.close());

    /** A server and a browser with nothing kept in it. No request is caught here: that would go around the service worker. */
    async function open(t, options = {}) {
      const server = await startServer();
      const context = await browser.newContext({ ...PHONE, locale: "en-US", ...options });
      const page = await context.newPage();
      const path = () => new URL(page.url()).pathname.replace(/(.)\/$/, "$1");
      const go = (address) => page.goto(server.base + address);
      /** Waits until the page on screen and its pictures are kept on the device. */
      const kept = (address) =>
        until(() => page.evaluate(async (wanted) => {
          for (const name of await caches.keys()) if (await (await caches.open(name)).match(wanted)) return true;
          return false;
        }, /\/$|\.\w+$/.test(address) ? address : `${address}/`));
      context.setDefaultTimeout(8000);
      t.after(async () => { await context.close(); await server.close(); });
      return { server, context, page, path, go, kept };
    }

    for (const colorScheme of ["light", "dark"]) {
      for (const width of [375, 390, 1280]) {
        test(`every page at ${width} px, ${colorScheme}: bar, contrast, no sideways scrolling`, async (t) => {
          const { page, go } = await open(t, { colorScheme, viewport: { width, height: 844 } });
          const errors = [];
          page.on("pageerror", (error) => errors.push(error.message));
          page.on("console", (message) => { if (message.type() === "error" && !/404|ERR_|Failed to load/.test(message.text())) errors.push(message.text()); });
          for (const address of both([...PAGES, ...OTHER])) {
            await go(address);
            await page.addStyleTag({ content: STILL });
            const indonesian = /^\/id(\/|$)/.test(address);
            const where = `${address} at ${width} ${colorScheme}`;
            assert.equal(await page.getAttribute("html", "lang"), indonesian ? "id" : "en", where);

            const back = page.getByRole("link", { name: indonesian ? "Kembali" : "Back", exact: true });
            assert.equal(await back.count(), address === "/" || address === "/id" ? 0 : 1, `back button on ${where}`);
            const theme = page.getByRole("button", { name: indonesian ? "Ganti tema terang atau gelap" : "Toggle theme" });
            const languages = ["English", "Bahasa Indonesia"].map((label) => page.getByRole("link", { name: label, exact: true }));
            for (const control of [...(await back.all()), theme, ...languages]) {
              const box = await control.boundingBox();
              assert.ok(box.height >= 44 && box.x >= 0 && box.x + box.width <= width && box.y >= 0 && box.y < 60, `${await control.textContent()} on ${where}: ${JSON.stringify(box)}`);
            }
            for (const control of [...(await back.all()), theme]) assert.ok((await control.boundingBox()).width >= 44, where);

            assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `sideways scrolling on ${where}`);
            for (const card of await page.locator("button[aria-expanded]").all()) {
              await card.click();
              assert.deepEqual(await page.evaluate(lowContrast), [], where);
            }
            await page.evaluate(() => document.querySelectorAll("details").forEach((d) => { d.open = true; }));
            assert.deepEqual(await page.evaluate(lowContrast), [], where);
          }
          assert.deepEqual(errors, []);
        });
      }
    }

    test("the bar stays on screen while the page scrolls", async (t) => {
      const { page, go } = await open(t);
      await go("/projects");
      await page.evaluate(() => scrollTo(0, 3000));
      const box = await page.getByRole("link", { name: "Back", exact: true }).boundingBox();
      assert.ok(box.y >= 0 && box.y < 20);
    });

    test("night mode is remembered and there before the first paint", async (t) => {
      const { page, go, context } = await open(t, { colorScheme: "light" });
      await go("/");
      await page.getByRole("button", { name: "Toggle theme" }).click();
      const dark = () => page.evaluate(() => [document.documentElement.classList.contains("dark"), getComputedStyle(document.documentElement).backgroundColor, document.querySelector('meta[name="theme-color"]').content]);
      assert.deepEqual(await dark(), [true, "rgb(29, 29, 22)", "#1d1d16"]);
      // The colour is already there when the <body> starts.
      await context.addInitScript(() => {
        new MutationObserver((_, observer) => {
          if (!document.body) return;
          window.__atBody = document.documentElement.style.backgroundColor;
          observer.disconnect();
        }).observe(document, { childList: true, subtree: true });
      });
      for (const address of ["/services/ai-employee", "/id/projects", "/no-such-page"]) {
        await go(address);
        assert.equal(await page.evaluate(() => window.__atBody), "rgb(29, 29, 22)", address);
        assert.equal((await dark())[0], true);
      }
      // A page that comes back from memory follows a change made on a later page.
      await go("/projects");
      await go("/saas");
      await page.getByRole("button", { name: "Toggle theme" }).click();
      await page.goBack();
      await page.waitForFunction(() => !document.documentElement.classList.contains("dark"));
    });

    test("a first visit follows the browser, and a choice is remembered", async (t) => {
      const { page, go, path } = await open(t, { locale: "id-ID" });
      await go("/services?from=mail");
      await page.waitForURL(/\/id\/services\/\?from=mail$/);
      await page.getByRole("link", { name: "English", exact: true }).focus();
      await page.keyboard.press("Enter");
      await page.waitForURL((url) => url.pathname === "/services/");
      await go("/");
      assert.equal(path(), "/");
      await go("/id/projects");
      await page.waitForURL((url) => url.pathname === "/projects/");
      await page.getByRole("link", { name: "Bahasa Indonesia", exact: true }).click();
      await page.waitForURL((url) => url.pathname === "/id/projects/");
      await go("/no-such-page");
      assert.ok(await page.getByRole("heading", { name: "Halaman tidak ditemukan" }).isVisible());
    });

    test("other languages and search engines get English", async (t) => {
      for (const options of [{ locale: "de-DE" }, { locale: "id-ID", userAgent: "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)" }]) {
        const { go, path } = await open(t, options);
        for (const address of ["/", "/projects"]) {
          await go(address);
          assert.equal(path(), address);
        }
        await go("/id/projects");
        assert.equal(path(), "/id/projects");
      }
    });

    for (const api of ["with", "without"]) {
      test(`the back button never leaves the site (${api} the navigation interface of the browser)`, async (t) => {
        const { page, go, path, context, server } = await open(t);
        if (api === "without") await context.addInitScript(() => { Object.defineProperty(window, "navigation", { value: undefined }); });
        const back = async (wanted) => {
          await page.getByRole("link", { name: /^(Back|Kembali)$/ }).click();
          await page.waitForURL((url) => url.pathname.replace(/(.)\/$/, "$1") === wanted);
        };
        const click = async (text, wanted) => {
          await page.getByRole("link", { name: text }).first().click();
          await page.waitForURL((url) => url.pathname.replace(/(.)\/$/, "$1") === wanted);
        };
        // Inside the site: the page before.
        await go("/");
        await click("Projects", "/projects");
        await click("SaaS", "/saas");
        await back("/projects");
        await back("/");
        // From another site: the parent page, up to the home page.
        await page.goto(`${server.base.replace("localhost", "127.0.0.1")}/llms.txt`); // another origin
        await page.evaluate((to) => { location.href = to; }, `${server.base}/services/web-developer`);
        await page.waitForURL(/web-developer/);
        await back("/services");
        await back("/");
        // The other language does not count as a step.
        await click("Services", "/services");
        await click("Bahasa Indonesia", "/id/services");
        await back("/id");
        // The assistant is not a page of the site.
        await go("/assistant/chat");
        await page.evaluate(() => { location.href = "/id/saas/"; });
        await page.waitForURL(/saas/);
        await back("/id");
        // Also when the page then changes to the chosen language.
        await go("/assistant/chat");
        await page.evaluate(() => { location.href = "/services"; });
        await page.waitForURL(/\/id\/services/);
        await back("/id");
        assert.equal(path(), "/id");
      });
    }

    test("an address with double slashes never leads to another site", async (t) => {
      const { page, go, server } = await open(t);
      for (const address of ["/id//evil.example/x", "//evil.example/x"]) {
        await go(address);
        await page.getByRole("heading", { name: /Page not found|Halaman tidak ditemukan/ }).waitFor();
        for (const label of ["English", "Bahasa Indonesia"]) {
          await page.getByRole("link", { name: label, exact: true }).click();
          await page.waitForTimeout(200);
          assert.ok(page.url().startsWith(server.base), page.url());
        }
      }
    });

    test("opened pages work without internet, others show the offline page", async (t) => {
      const { page, go, server, kept } = await open(t);
      await go("/projects");
      await kept("/projects");
      await kept("/offline");
      await go("/services/web-developer");
      await kept("/services/web-developer");
      await kept("/images/projects/delete-msgs-1.jpg");
      await kept("/images/projects/dfly-1.jpg");
      server.state.down = true;

      await go("/projects");
      assert.ok(await page.getByRole("heading", { name: "Projects" }).isVisible());
      assert.ok(await page.evaluate(() => document.fonts.ready.then(() => document.fonts.check("16px " + getComputedStyle(document.body).fontFamily.split(",")[0]))));
      assert.ok(await page.waitForFunction(() => [...document.images].filter((i) => i.src.includes("/images/")).every((i) => i.complete && i.naturalWidth > 0)));
      await page.getByRole("button", { name: "Next image" }).first().click({ force: true });

      await go("/saas");
      assert.ok(await page.getByRole("heading", { name: "No internet connection" }).isVisible());
      await page.getByRole("link", { name: "Bahasa Indonesia", exact: true }).click();
      await page.getByRole("heading", { name: "Tidak ada koneksi internet" }).waitFor();
      assert.match(page.url(), /\/id\/saas\/$/);
      await page.getByRole("link", { name: "English", exact: true }).click();
      await page.getByRole("heading", { name: "No internet connection" }).waitFor();

      server.state.down = false;
      await page.getByRole("button", { name: "Try again" }).click();
      await page.getByRole("heading", { name: "SaaS Tools" }).waitFor();
    });

    test("an opened page opens at once on a slow network", async (t) => {
      const { page, go, server, kept } = await open(t);
      await go("/services");
      await kept("/services");
      server.state.delay = 4000;
      const start = Date.now();
      await page.goto(`${server.base}/services`, { waitUntil: "commit" });
      await page.getByRole("heading", { name: "Services" }).waitFor();
      assert.ok(Date.now() - start < 2000, `${Date.now() - start} ms`);
    });

    test("nothing of the assistant is kept or answered", async (t) => {
      const { page, go, server, kept } = await open(t);
      await go("/");
      await kept("/");
      await go("/services");
      await kept("/services");
      const asked = server.state.requests.filter((path) => path.startsWith("/assistant/")).length;
      await go("/services");
      assert.ok(server.state.requests.filter((path) => path.startsWith("/assistant/")).length > asked);
      const names = await page.evaluate(async () => {
        const all = [];
        for (const name of await caches.keys()) for (const request of await (await caches.open(name)).keys()) all.push(new URL(request.url).pathname);
        return all;
      });
      assert.ok(names.length > 10);
      assert.deepEqual(names.filter((path) => /assistant|notepad/.test(path)), []);
      server.state.down = true;
      await assert.rejects(go("/assistant/chat"));
    });

    // Several times, because the moment in which the new worker takes over differs.
    for (const round of [1, 2, 3]) test(`a new release replaces the kept pages, never a mix (${round})`, async (t) => {
      const { page, go, server, kept } = await open(t);
      await go("/projects");
      await kept("/projects");
      await kept("/images/projects/vs-1.jpg");
      await go("/services");
      await kept("/services");

      // The next release: other texts, another name, and the same picture address with another picture.
      const old = readFileSync("out/index.html", "utf8").match(/<meta name="release" content="([^"]+)"/)[1];
      const next = mkdtempSync(join(tmpdir(), "next-release-"));
      cpSync("out", next, { recursive: true });
      for (const file of readdirSync(next, { recursive: true })) {
        if (!/\.(html|js|txt)$/.test(file)) continue;
        const path = join(next, file);
        writeFileSync(path, readFileSync(path, "utf8").replaceAll(old, "ffffffffffffffff").replaceAll("Professional, Client Work", "SECOND RELEASE"));
      }

      // Half copied: the pages are new, the worker is still old. Nothing old may be answered for a new page.
      const worker = readFileSync(join(next, "sw.js"), "utf8");
      writeFileSync(join(next, "sw.js"), readFileSync("out/sw.js"));
      server.state.root = next;
      await go("/saas");
      await page.waitForTimeout(300);
      const keptNames = () => page.evaluate(async () => {
        const all = {};
        for (const name of await caches.keys()) all[name.split("-")[1]] = (await (await caches.open(name)).keys()).map((r) => new URL(r.url).pathname).filter((p) => p.endsWith("/")).sort();
        return all;
      });
      assert.ok(!(await keptNames())[old].includes("/saas/"), "a page of the new release was kept with the old ones");
      await go("/projects");
      assert.ok(await page.getByText("Professional, Client Work").isVisible(), "the old page is still whole");

      // Complete: the next visit, here of a page that was not kept, brings the new worker, which fetches the kept pages again.
      writeFileSync(join(next, "sw.js"), worker);
      await go("/on-device");
      await until(() => page.evaluate(async () => {
        const names = await caches.keys();
        return names.length === 1 && names[0].startsWith("site-ffffffffffffffff-");
      }));
      const now = await keptNames();
      assert.deepEqual(Object.keys(now), ["ffffffffffffffff"]);
      for (const address of ["/projects/", "/services/", "/offline/", "/id/offline/"]) assert.ok(now.ffffffffffffffff.includes(address), address);
      assert.ok(await page.evaluate(async () => (await caches.match("/images/projects/vs-1.jpg")) !== undefined), "pictures that did not change stay");
      await go("/saas"); // the next page does not hang
      server.state.down = true;
      await go("/projects");
      assert.ok(await page.getByText("SECOND RELEASE").isVisible());
    });

    test("going back to a release without a service worker shows that release, and leaves the chat's copies alone", async (t) => {
      const { page, go, server, kept } = await open(t);
      await go("/services");
      await kept("/services");
      await page.evaluate(async () => (await caches.open("zja-page")).put("/assistant/kept", new Response("chat")));
      const before = mkdtempSync(join(tmpdir(), "release-before-"));
      cpSync("out", before, { recursive: true });
      for (const file of readdirSync(before, { recursive: true })) {
        if (!file.endsWith(".html")) continue;
        const path = join(before, file);
        // The old pages do not register a worker.
        writeFileSync(path, readFileSync(path, "utf8").replaceAll("Professional, Client Work", "RELEASE BEFORE").replace(/navigator\.serviceWorker/g, "navigator.none").replaceAll("/sw.js", "/none.js"));
      }
      cpSync("scripts/go-back-worker.js", join(before, "sw.js"));
      server.state.root = before;
      await go("/on-device");
      await page.evaluate(async () => (await navigator.serviceWorker.getRegistration("/"))?.update()).catch(() => {});
      await until(() => page.evaluate(async () => {
        const names = await caches.keys();
        return names.length === 1 && names[0] === "zja-page" && !(await navigator.serviceWorker.getRegistration("/"));
      }));
      await go("/projects");
      assert.ok(await page.getByText("RELEASE BEFORE").isVisible());
    });

    test("video and sound stop when the page is left, also by going back", async (t) => {
      const { page, go } = await open(t);
      await go("/");
      await go("/on-device");
      await page.evaluate(() => {
        const sound = document.createElement("audio");
        sound.pause = () => { sessionStorage.setItem("stopped", String(Number(sessionStorage.getItem("stopped") ?? 0) + 1)); };
        document.body.append(sound);
      });
      await page.goBack();
      assert.equal(await page.evaluate(() => sessionStorage.getItem("stopped")), "1");
    });
  });
}
