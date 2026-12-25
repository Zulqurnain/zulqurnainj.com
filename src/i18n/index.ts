// Two languages. English is the source: its text stands in the code, and the
// files in ./id hold the Indonesian text for it. A missing text stays English.
export type Locale = "en" | "id";

export const localeNames: Record<Locale, string> = {
  en: "English",
  id: "Bahasa Indonesia",
};

/** Every page that exists in both languages, as its English address. */
export const pagePaths = [
  "/",
  "/services",
  "/services/ai-employee",
  "/services/mobile-developer",
  "/services/web-developer",
  "/projects",
  "/saas",
  "/on-device",
] as const;

export type PagePath = (typeof pagePaths)[number];

export type Texts = Readonly<Record<string, string>>;

export type Translate = (english: string) => string;

export function translator(locale: Locale, indonesian: Texts): Translate {
  return (english) => (locale === "id" ? (indonesian[english] ?? english) : english);
}

/** The address of a page in a language: "/services" is "/id/services" in Indonesian. */
export function localPath(locale: Locale, path: string): string {
  if (locale === "en") return path;
  return path === "/" ? "/id" : `/id${path}`;
}

/** Splits the address in the browser into its language and its English address. */
export function splitPath(pathname: string): { locale: Locale; path: string } {
  const clean = pathname.replace(/\/index\.html$/, "/").replace(/\/+$/, "") || "/";
  if (clean === "/id") return { locale: "id", path: "/" };
  if (clean.startsWith("/id/")) return { locale: "id", path: clean.slice(3) };
  return { locale: "en", path: clean };
}

export function isSitePage(pathname: string): boolean {
  return (pagePaths as readonly string[]).includes(splitPath(pathname).path);
}
