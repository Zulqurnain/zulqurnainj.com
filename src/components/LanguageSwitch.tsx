"use client";

import { localeNames, localPath, type Locale } from "@/i18n";
import { addressIn, replacePage } from "@/lib/back";
import { LANGUAGE_KEY } from "@/lib/boot";

const locales: Locale[] = ["en", "id"];

function remember(locale: Locale) {
  try {
    localStorage.setItem(LANGUAGE_KEY, locale);
  } catch {}
}

export function LanguageSwitch({ locale, path, label }: { locale: Locale; path: string; label: string }) {
  return (
    <nav aria-label={label} className="ml-auto flex items-center">
      {locales.map((l) => (
        <a
          key={l}
          href={localPath(l, path)}
          hrefLang={l}
          lang={l}
          aria-current={l === locale ? "true" : undefined}
          onAuxClick={() => remember(l)}
          onClick={(e) => {
            remember(l);
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            // The other language takes the place of this page, so "back" does not change the language again.
            e.preventDefault();
            if (l !== locale) replacePage(addressIn(l));
          }}
          className={`flex h-11 items-center whitespace-nowrap px-2 text-sm transition-colors ${
            l === locale
              ? "font-semibold text-olive-800 dark:text-olive-100 underline decoration-2 underline-offset-4"
              : "font-medium text-olive-600 dark:text-olive-400 hover:text-olive-800 dark:hover:text-olive-100"
          }`}
        >
          {localeNames[l]}
        </a>
      ))}
    </nav>
  );
}
