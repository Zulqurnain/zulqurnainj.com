import type { MetadataRoute } from "next";
import { absolute, alternates } from "@/lib/pageMetadata";
import type { Locale, PagePath } from "@/i18n";

export const dynamic = "force-static";

type Entry = { path: PagePath; changeFrequency: "weekly" | "monthly"; priority: number };

const pages: Entry[] = [
  { path: "/",                          changeFrequency: "weekly",  priority: 1.0 },
  { path: "/services",                  changeFrequency: "monthly", priority: 0.9 },
  { path: "/services/ai-employee",      changeFrequency: "monthly", priority: 0.9 },
  { path: "/services/mobile-developer", changeFrequency: "monthly", priority: 0.9 },
  { path: "/services/web-developer",    changeFrequency: "monthly", priority: 0.9 },
  { path: "/projects",                  changeFrequency: "monthly", priority: 0.8 },
  { path: "/on-device",                 changeFrequency: "monthly", priority: 0.7 },
  { path: "/saas",                      changeFrequency: "monthly", priority: 0.8 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const locales: Locale[] = ["en", "id"];
  return locales.flatMap((locale) =>
    pages.map(({ path, changeFrequency, priority }) => ({
      url: absolute(locale, path),
      lastModified,
      changeFrequency,
      priority,
      alternates: { languages: alternates(path) },
    })),
  );
}
