import type { Metadata } from "next";
import { localPath, translator, type Locale } from "@/i18n";
import { common } from "@/i18n/id/common";
import { RetryButton } from "@/components/RetryButton";
import { TopBar } from "@/components/TopBar";

export function offlineMetadata(locale: Locale): Metadata {
  const t = translator(locale, common);
  return {
    title: t("No internet connection"),
    description: t("This page is not on your device yet."),
    alternates: { canonical: null, languages: {} },
    robots: { index: false, follow: false },
  };
}

/** Shown by the service worker in the place of a page that cannot be reached. */
export function OfflineView({ locale }: { locale: Locale }) {
  const t = translator(locale, common);
  return (
    <>
      <TopBar locale={locale} path="/offline" width="max-w-xl" />
      <div className="mx-auto flex w-full max-w-xl flex-col items-start gap-4 px-4 py-16">
        <h1 className="text-2xl font-semibold text-olive-800 dark:text-olive-100">{t("No internet connection")}</h1>
        <p className="leading-relaxed text-olive-700 dark:text-olive-300">
          {t("You have not opened this page before, so it is not on your device yet. Pages you have already opened still work.")}
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <RetryButton label={t("Try again")} />
          <a
            href={localPath(locale, "/")}
            className="flex h-11 items-center rounded-xl px-4 text-sm font-semibold text-olive-800 dark:text-olive-100 underline underline-offset-4"
          >
            {t("Go to the home page")}
          </a>
        </div>
      </div>
    </>
  );
}
