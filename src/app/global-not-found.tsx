import type { Metadata } from "next";
import { SiteDocument } from "@/components/SiteDocument";
import { TopBar } from "@/components/TopBar";
import { localPath, translator, type Locale } from "@/i18n";
import { common } from "@/i18n/id/common";
import "./globals.css";

export const metadata: Metadata = {
  title: "Page not found | Zulqurnain Haider",
  description: "This address does not exist on zulqurnainj.com.",
};

function Message({ locale }: { locale: Locale }) {
  const t = translator(locale, common);
  return (
    <>
      <TopBar locale={locale} path="/404" width="max-w-xl" />
      <div className="mx-auto flex w-full max-w-xl flex-col items-start gap-4 px-4 py-16">
        <h1 className="text-2xl font-semibold text-olive-800 dark:text-olive-100">{t("Page not found")}</h1>
        <p className="leading-relaxed text-olive-700 dark:text-olive-300">
          {t("This address does not exist. The page may have moved, or the link has a mistake.")}
        </p>
        <a
          href={localPath(locale, "/")}
          className="flex h-11 items-center rounded-xl bg-olive-800 px-5 text-sm font-semibold text-olive-100 dark:bg-olive-100 dark:text-olive-900 hover:opacity-80 transition-opacity"
        >
          {t("Go to the home page")}
        </a>
      </div>
    </>
  );
}

/** One file serves every unknown address, so it holds both languages. The script in <head> picks one. */
export default function GlobalNotFound() {
  return (
    <SiteDocument locale="en" notFound>
      <div lang="en" className="only-en"><Message locale="en" /></div>
      <div lang="id" className="only-id"><Message locale="id" /></div>
    </SiteDocument>
  );
}
