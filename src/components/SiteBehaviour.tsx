"use client";

import { useEffect } from "react";

const RELEASE = process.env.SITE_RELEASE ?? "";

/** True when the pages kept on this device belong to another release than this page. */
async function pageIsOld(): Promise<boolean> {
  const kept = (await caches.keys()).filter((name) => name.startsWith("site-"));
  return kept.length > 0 && !kept.some((name) => name.startsWith(`site-${RELEASE}-`));
}

function stopSound() {
  document.querySelectorAll<HTMLMediaElement>("video, audio").forEach((media) => media.pause());
  window.speechSynthesis?.cancel();
}

export function SiteBehaviour() {
  // "pagehide" also comes when the visitor swipes back and the page is kept in memory.
  useEffect(() => {
    window.addEventListener("pagehide", stopSound);
    return () => window.removeEventListener("pagehide", stopSound);
  }, []);

  // Pages that were opened stay on the device, see scripts/service-worker.js.
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    const worker = navigator.serviceWorker;
    const stop = new AbortController();
    const { signal } = stop;
    let used = false;

    const keepThisPage = async () => {
      const registration = await worker.ready;
      registration.active?.postMessage({ type: "visited" });
    };
    const register = async () => {
      try {
        await worker.register("/sw.js", { updateViaCache: "none" });
        await keepThisPage();
      } catch {
        // the site works without it, only not offline
      }
    };
    if (document.readyState === "complete") void register();
    else window.addEventListener("load", () => void register(), { signal });

    const reloadIfOld = async () => {
      if (await pageIsOld().catch(() => false)) window.location.reload();
    };
    // A new release came while the page opened. Show it, unless the visitor is already busy here.
    for (const kind of ["pointerdown", "keydown", "wheel", "touchstart"]) {
      window.addEventListener(kind, () => { used = true; }, { signal, passive: true });
    }
    worker.addEventListener("controllerchange", () => { if (!used) void reloadIfOld(); }, { signal });
    window.addEventListener("pageshow", (e) => { if (e.persisted) void reloadIfOld(); }, { signal });
    document.addEventListener(
      "visibilitychange",
      () => {
        if (document.visibilityState !== "visible") return;
        worker.getRegistration().then((r) => r?.update()).catch(() => {});
      },
      { signal },
    );
    return () => stop.abort();
  }, []);

  return null;
}
