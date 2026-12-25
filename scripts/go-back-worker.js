// For going back to a release before 2.0.0, which had no service worker: copy this file to public/sw.js there and publish it with that release.
// Without it, phones and computers would keep showing the pages of the newer release from their own copy.
// It removes only the copies of this website, takes itself away and loads the open pages again. The chat has its own worker and is not touched.
"use strict";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) =>
  event.waitUntil(
    (async () => {
      for (const name of await caches.keys()) if (name.startsWith("site-")) await caches.delete(name);
      await self.clients.claim();
      const open = await self.clients.matchAll({ type: "window" });
      await self.registration.unregister();
      await Promise.all(open.map((page) => page.navigate(page.url).catch(() => {})));
    })(),
  ),
);
