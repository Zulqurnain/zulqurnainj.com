import { localPath, translator, type Locale } from "@/i18n";
import { common } from "@/i18n/id/common";
import { BackButton } from "./BackButton";
import { LanguageSwitch } from "./LanguageSwitch";
import { ThemeToggle } from "./ThemeToggle";

/** Stays at the top of every page: back (not on the home page), language, light or dark. */
export function TopBar({ locale, path, width }: { locale: Locale; path: string; width: string }) {
  const t = translator(locale, common);
  const parent = path.startsWith("/services/") ? "/services" : "/";
  return (
    <div className="sticky top-0 z-30 w-full pt-[env(safe-area-inset-top)] bg-olive-100/95 dark:bg-olive-900/95 backdrop-blur-sm">
      <div className={`mx-auto flex h-13 w-full items-center gap-1 px-4 ${width}`}>
        {path !== "/" && <BackButton parent={localPath(locale, parent)} label={t("Back")} />}
        <LanguageSwitch locale={locale} path={path} label={t("Language")} />
        <ThemeToggle label={t("Toggle theme")} />
      </div>
    </div>
  );
}
