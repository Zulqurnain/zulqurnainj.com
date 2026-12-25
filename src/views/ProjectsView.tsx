import type { Metadata } from "next";
import { translator, type Locale } from "@/i18n";
import { projects } from "@/i18n/id/projects";
import { pageMetadata } from "@/lib/pageMetadata";
import { TopBar } from "@/components/TopBar";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Divider } from "@/components/Divider";
import { ProjectsSection } from "@/components/ProjectsSection";

export function projectsMetadata(locale: Locale): Metadata {
  const t = translator(locale, projects);
  return pageMetadata(locale, "/projects", {
    title: t("Projects"),
    description: t("Projects by Zulqurnain Haider — 18+ apps shipped across fintech, retail, EdTech, transit, and healthcare. React Native, Flutter, iOS, Android, AI/RAG, Web."),
    shareTitle: t("Projects | Zulqurnain Haider"),
    shareDescription: t("18+ apps shipped across fintech, retail, EdTech, transit, and healthcare. React Native, Flutter, Go, AI/RAG."),
  });
}

export function ProjectsView({ locale }: { locale: Locale }) {
  return (
    <>
      <TopBar locale={locale} path="/projects" width="max-w-6xl" />
      <div className="bg-olive-100 dark:bg-olive-900 min-h-screen w-full flex justify-center py-10">
        <div className="flex flex-col gap-6 w-full max-w-6xl px-4">

          <div className="animate-in w-full max-w-xl">
            <Header locale={locale} path="/projects" />
          </div>

          <div className="animate-in animate-delay-1 w-full max-w-xl">
            <Divider />
          </div>

          <div className="animate-in animate-delay-2 w-full">
            <ProjectsSection locale={locale} />
          </div>

          <div className="animate-in animate-delay-3 w-full max-w-xl">
            <Divider />
          </div>

          <div className="animate-in animate-delay-4 w-full max-w-xl">
            <Footer locale={locale} />
          </div>

        </div>
      </div>
    </>
  );
}
