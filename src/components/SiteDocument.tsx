import type { Locale } from "@/i18n";
import { bootScript } from "@/lib/boot";
import { fontClasses } from "@/lib/fonts";
import { structuredData } from "@/lib/siteMetadata";
import { SiteBehaviour } from "./SiteBehaviour";

/** The frame around every page: language, colours, fonts and the assistant button. */
export function SiteDocument({
  locale,
  notFound = false,
  children,
}: {
  locale: Locale;
  notFound?: boolean;
  children: React.ReactNode;
}) {
  return (
    <html lang={locale} suppressHydrationWarning className={fontClasses}>
      {/* eslint-disable-next-line @next/next/no-head-element -- this is the root layout of the app router */}
      <head>
        {/* Prevents dark-mode flash on load, and opens the page in the right language */}
        <script dangerouslySetInnerHTML={{ __html: bootScript(notFound ? "not-found" : locale) }} />
        <meta name="release" content={process.env.SITE_RELEASE} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData(locale)) }}
        />
      </head>
      <body>
        {children}
        <SiteBehaviour />
        {/* Social channels moved into the Footer; the floating assistant button below stays. */}
        <script src="/assistant/static/widget.js" defer />
      </body>
    </html>
  );
}
