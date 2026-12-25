import type { Metadata } from "next";
import { translator, type Locale } from "@/i18n";
import { services } from "@/i18n/id/services";
import { pageMetadata } from "@/lib/pageMetadata";
import { TopBar } from "@/components/TopBar";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Divider } from "@/components/Divider";
import { ServicesList } from "@/components/ServicesList";

export function servicesMetadata(locale: Locale): Metadata {
  const t = translator(locale, services);
  const title = t("Services: AI Employee, Mobile and Web Development | Zulqurnain Haider");
  const description = t(
    "Three ways Zulqurnain Haider can help: a custom AI employee in your chat app, mobile apps for iOS and Android, and web products with AI built in.",
  );
  return pageMetadata(locale, "/services", { title, description, shareTitle: title, shareDescription: description });
}

export function ServicesView({ locale }: { locale: Locale }) {
  const t = translator(locale, services);
  return (
    <>
      <TopBar locale={locale} path="/services" width="max-w-xl" />
      <div className="bg-olive-100 dark:bg-olive-900 min-h-screen w-full flex justify-center py-10">
        <div className="flex flex-col gap-6 items-center w-full max-w-xl px-4">

          <div className="animate-in w-full">
            <Header locale={locale} path="/services" />
          </div>

          <div className="animate-in animate-delay-1 w-full">
            <Divider />
          </div>

          <div className="animate-in animate-delay-2 w-full flex flex-col gap-1">
            <h2 className="font-semibold text-sm text-olive-600 dark:text-olive-400 uppercase tracking-wider">{t("Services")}</h2>
            <p className="text-sm text-olive-600 dark:text-olive-400 leading-relaxed">
              {t("Three ways I can help — expand each card to learn more.")}
            </p>
          </div>

          <ServicesList locale={locale} />

          <div className="animate-in animate-delay-4 w-full">
            <Divider />
          </div>

          <div className="animate-in animate-delay-4 w-full">
            <Footer locale={locale} />
          </div>

        </div>
      </div>
    </>
  );
}
