import { isSitePage, splitPath } from "@/i18n";
import { ENTRY_KEY } from "./boot";

function isOurs(address: string | null | undefined): boolean {
  if (!address) return false;
  const url = new URL(address);
  return url.origin === window.location.origin && isSitePage(url.pathname);
}

const clean = (pathname: string) => pathname.replace(/\/+$/, "") || "/";

function readEntries(): string[] {
  try {
    const value: unknown = JSON.parse(sessionStorage.getItem(ENTRY_KEY) ?? "[]");
    return Array.isArray(value) ? value.filter((v) => typeof v === "string") : [];
  } catch {
    return [];
  }
}

/** Notes that the page before this address is not one of ours. */
function markEntry(pathname: string) {
  try {
    sessionStorage.setItem(ENTRY_KEY, JSON.stringify([...new Set([...readEntries(), clean(pathname)])]));
  } catch {
    // no storage: the browser that needs this note then uses the referrer alone
  }
}

/** True only when the page before this one is surely a page of this site. */
function previousIsOurs(): boolean {
  const nav = (window as { navigation?: { currentEntry?: { index: number } | null; entries(): { url: string | null }[] } })
    .navigation;
  if (nav?.currentEntry) {
    return nav.currentEntry.index > 0 && isOurs(nav.entries()[nav.currentEntry.index - 1]?.url);
  }
  return (
    window.history.length > 1 &&
    isOurs(document.referrer) &&
    !readEntries().includes(clean(window.location.pathname))
  );
}

/** Opens an address in the place of this page, so it does not add a step to the history. */
export function replacePage(address: string) {
  if (!previousIsOurs()) markEntry(new URL(address, window.location.href).pathname);
  window.location.replace(address);
}

/** One step back inside the site, or to the parent page. Never to another site. */
export function goBack(parent: string) {
  if (previousIsOurs()) window.history.back();
  else replacePage(parent);
}

/** The address of the page now on screen, in the other language. */
export function addressIn(locale: "en" | "id"): string {
  const { search, hash } = window.location;
  // "//name" would be read as another site, also after "/id" is taken away.
  const pathname = window.location.pathname.replace(/\/{2,}/g, "/");
  const { path } = splitPath(pathname);
  const prefix = locale === "id" ? "/id" : "";
  return `${prefix}${path === "/" ? "/" : `${path}/`}${search}${hash}`;
}
