import type { Metadata } from "next";
import { localPath, translator, type Locale } from "@/i18n";
import { home } from "@/i18n/id/home";
import { pageMetadata } from "@/lib/pageMetadata";
import { TopBar } from "@/components/TopBar";
import { Rich } from "@/i18n/Rich";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Divider } from "@/components/Divider";

export function homeMetadata(locale: Locale): Metadata {
  const t = translator(locale, home);
  return pageMetadata(locale, "/", {
    title: t("Zulqurnain Haider — Senior Full Stack Developer (Gen AI)"),
    description: t("Zulqurnain Haider — Senior Full Stack Developer (Gen AI). 8+ years shipping mobile, web, and AI/LLM systems for enterprise fintech and retail platforms — Android, React Native, Node.js, RAG pipelines."),
    shareTitle: t("Zulqurnain Haider — Senior Full Stack Developer (Gen AI)"),
    shareDescription: t("8+ years shipping mobile, web, and AI/LLM systems for enterprise fintech and retail platforms."),
  });
}

const skills = [
  { label: "React Native", cat: "mobile" },
  { label: "Flutter", cat: "mobile" },
  { label: "iOS, Swift", cat: "mobile" },
  { label: "Android, Kotlin", cat: "mobile" },
  { label: "Next.js", cat: "web" },
  { label: "React", cat: "web" },
  { label: "NestJS", cat: "web" },
  { label: "TypeScript", cat: "web" },
  { label: "Go", cat: "web" },
  { label: "Python", cat: "web" },
  { label: "Gen AI", cat: "ai" },
  { label: "RAG", cat: "ai" },
  { label: "Agentic AI", cat: "ai" },
  { label: "OpenAI / Claude API", cat: "ai" },
  { label: "AWS", cat: "devops" },
  { label: "Docker", cat: "devops" },
  { label: "Kubernetes", cat: "devops" },
  { label: "PostgreSQL", cat: "devops" },
];

const catColor: Record<string, string> = {
  mobile: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300",
  web: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300",
  ai: "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300",
  devops: "bg-olive-200 text-olive-700 dark:bg-olive-800 dark:text-olive-300",
};

const services = [
  { href: "/services/ai-employee", label: "AI Employee", color: "bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400" },
  { href: "/services/mobile-developer", label: "Mobile Developer", color: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400" },
  { href: "/services/web-developer", label: "Web Developer", color: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400" },
];

export function HomeView({ locale }: { locale: Locale }) {
  const t = translator(locale, home);
  return (
    <>
      <TopBar locale={locale} path="/" width="max-w-xl" />
      <div className="bg-olive-100 dark:bg-olive-900 min-h-screen w-full flex justify-center py-5">
        <div className="flex flex-col gap-3 items-center w-full max-w-xl px-4">

          <div className="animate-in w-full">
            <Header locale={locale} path="/" />
          </div>

          {/* AI × Mobile positioning block */}
          <div className="animate-in animate-delay-2 w-full flex flex-col gap-2 rounded-2xl bg-white dark:bg-olive-950 border border-olive-200 dark:border-olive-800 p-3.5">
            <p className="text-xs font-mono text-olive-600 dark:text-olive-400 uppercase tracking-wider">AI × Mobile</p>
            <p className="text-olive-800 dark:text-olive-100 text-sm leading-relaxed">
              <span className="font-semibold">{t("Shipping on-device AI that keeps data on the phone.")}</span>{" "}
              {t("RAG and LLM pipelines that run on-device, not in the cloud —")}{" "}
              <a href={localPath(locale, "/on-device")} className="text-olive-700 dark:text-olive-300 hover:underline font-medium">{t("see the proof →")}</a>
            </p>
            <div className="flex flex-wrap gap-2">
              {["On-device LLM", "RAG pipelines", "React Native", "Flutter"].map((tag) => (
                <span key={tag} className="text-[11px] px-2 py-1 rounded-md bg-olive-100 dark:bg-olive-900 text-olive-700 dark:text-olive-300 font-medium">
                  {t(tag)}
                </span>
              ))}
            </div>
          </div>

          {/* Bio */}
          <div className="font-normal min-w-full text-olive-800 dark:text-olive-100 text-sm/5 text-justify flex flex-col gap-2.5">
            <p className="animate-in animate-delay-1">
              <Rich
                text={t("I'm Zulqurnain — a <b>Senior Full Stack Developer (Gen AI)</b> based in Jakarta, Indonesia, with 8+ years across mobile, full-stack web, and Gen AI. I build production mobile apps, private on-device AI, and full-stack web systems for enterprise fintech and EdTech platforms serving millions of users — moving fast, owning the full stack, zero to production.")}
                tags={{ b: (part) => <span className="font-medium">{part}</span> }}
              />
            </p>
            <p className="animate-in animate-delay-2">
              <Rich
                text={t("When I'm not writing code, I'm on the road exploring new places and cultures. Open to client work, collabs, and new adventures. <mail>Say hello</mail> or find me on <linkedin>LinkedIn</linkedin>.")}
                tags={{
                  mail: (part) => <a href="mailto:zulqurnainjj@gmail.com" className="link">{part}</a>,
                  linkedin: (part) => <a href="https://linkedin.com/in/zulqurnainj" target="_blank" rel="noopener noreferrer" className="link">{part}</a>,
                }}
              />
            </p>
          </div>

          {/* Skills */}
          <div className="animate-in animate-delay-3 w-full flex flex-col gap-2.5">
            <p className="text-olive-600 dark:text-olive-400 text-sm uppercase font-mono">{t("Skills")}</p>
            <div className="flex flex-wrap gap-2">
              {skills.map((s) => (
                <span key={s.label} className={`text-xs px-2.5 py-1 rounded-full font-medium ${catColor[s.cat]}`}>
                  {s.label}
                </span>
              ))}
            </div>
          </div>

          <div className="animate-in animate-delay-4 w-full">
            <Divider />
          </div>

          {/* Services */}
          <div className="animate-in animate-delay-5 w-full flex flex-col gap-2.5">
            <p className="text-olive-600 dark:text-olive-400 text-sm uppercase font-mono">{t("What I offer")}</p>
            <div className="flex flex-wrap gap-2">
              {services.map((svc) => (
                <a
                  key={svc.href}
                  href={localPath(locale, svc.href)}
                  className={`text-xs font-medium px-3 py-1.5 rounded-full ${svc.color} hover:opacity-80 transition-opacity`}
                >
                  {t(svc.label)}
                </a>
              ))}
            </div>
          </div>

          <div className="animate-in animate-delay-6 w-full">
            <Divider />
          </div>

          <div className="animate-in animate-delay-6 w-full">
            <Footer locale={locale} />
          </div>

        </div>
      </div>
    </>
  );
}
