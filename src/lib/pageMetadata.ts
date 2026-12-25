import type { Metadata } from "next";
import { localPath, type Locale, type PagePath } from "@/i18n";

export const BASE = "https://zulqurnainj.com";

export const absolute = (locale: Locale, path: string) => {
  const address = localPath(locale, path);
  return address === "/" ? BASE : `${BASE}${address}`;
};

/** The addresses of one page in both languages, for hreflang and the sitemap. */
export const alternates = (path: PagePath) => ({
  en: absolute("en", path),
  id: absolute("id", path),
  "x-default": absolute("en", path),
});

type PageText = {
  title: string;
  description: string;
  shareTitle: string;
  shareDescription: string;
  twitter?: { title: string; description: string };
};

export function pageMetadata(locale: Locale, path: PagePath, text: PageText): Metadata {
  const url = absolute(locale, path);
  const share = { title: text.shareTitle, description: text.shareDescription };
  return {
    title: text.title,
    description: text.description,
    alternates: { canonical: url, languages: alternates(path) },
    openGraph: {
      url,
      ...share,
      images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
      ...(locale === "id"
        ? { type: "website" as const, siteName: "Zulqurnain Haider", locale: "id_ID", alternateLocale: "en_US" }
        : {}),
    },
    ...(text.twitter || locale === "id"
      ? { twitter: { card: "summary_large_image" as const, ...(text.twitter ?? { ...share, images: ["/og-image.jpg"] }) } }
      : {}),
  };
}
