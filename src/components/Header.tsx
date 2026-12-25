import { localPath, translator, type Locale } from "@/i18n";
import { common } from "@/i18n/id/common";

type NavItem = {
  label: string;
  href: string;
  external?: boolean;
};

const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "SaaS", href: "/saas" },
  { label: "Contact", href: "mailto:zulqurnainjj@gmail.com" },
  { label: "LinkedIn", href: "https://linkedin.com/in/zulqurnainj", external: true },
  { label: "Linktree", href: "https://linktr.ee/zulqurnainjj", external: true },
  { label: "llms.txt", href: "/llms.txt", external: true },
];

export function Header({ locale, path }: { locale: Locale; path: string }) {
  const t = translator(locale, common);

  return (
    <div className="flex flex-col gap-2.5 items-start w-full">
      {/* Avatar + identity row */}
      <div className="flex items-center gap-4 w-full">
        <div className="shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/profile.jpg"
            alt="Zulqurnain Haider"
            className="size-14 rounded-full object-cover ring-2 ring-olive-300 dark:ring-olive-700"
            loading="eager"
          />
        </div>
        <div className="flex flex-col gap-0.5 min-w-0">
          <h1 className="font-semibold text-olive-800 dark:text-olive-100 text-xl leading-tight">
            Zulqurnain Haider
          </h1>
          <p className="text-sm text-olive-600 dark:text-olive-400 font-serif italic leading-snug">
            {t("Senior Full Stack Developer (Gen AI) — shipping on-device AI that keeps data on the phone.")}
          </p>
          <p className="text-xs text-olive-600 dark:text-olive-400 mt-0.5">
            {t("Jakarta, Indonesia, Open to remote worldwide")}
          </p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex flex-wrap gap-x-4 gap-y-1.5 items-center w-full">
        {navItems.map(({ label, href, external }) => {
          const isActive = path === href;
          return (
            <a
              key={label}
              href={href.startsWith("/") ? localPath(locale, href) : href}
              aria-current={isActive ? "page" : undefined}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className={
                isActive
                  ? "font-semibold text-sm text-olive-800 dark:text-olive-100"
                  : "font-medium text-sm text-olive-600 dark:text-olive-400 hover:text-olive-800 dark:hover:text-olive-100 transition-all"
              }
            >
              {t(label)}
            </a>
          );
        })}
      </nav>
    </div>
  );
}
