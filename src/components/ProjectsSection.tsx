import { ImageSlider } from "@/components/ImageSlider";
import { translator, type Locale, type Translate } from "@/i18n";
import { projects as indonesian } from "@/i18n/id/projects";

type Project = {
  name: string;
  description: string;
  platform: string;
  tools: string[];
  images: string[];
  storeUrl?: string;
  storeLabel?: string;
  category: "professional" | "personal";
};

const P = (name: string) => `/images/projects/${name}`;

const projects: Project[] = [
  // ── Professional ───────────────────────────────────────────────────────────
  {
    name: "Genius Drills",
    description:
      "AI-powered K-12 math practice platform that builds speed, accuracy, and confidence through adaptive interactive drills with real-time feedback.",
    platform: "Web, AI",
    tools: ["Next.js", "React", "OpenAI", "RAG", "Kafka", "AWS ECS", "TypeScript"],
    images: [P("genius-drills-1.jpg")],
    storeUrl: "https://geniusdrills.com",
    storeLabel: "Open App",
    category: "professional",
  },
  {
    name: "Spirit of Math Contest",
    description:
      "Online competition platform hosting timed math contests, automated grading, live leaderboards, and PDF certificate generation for thousands of students.",
    platform: "Web",
    tools: ["Next.js", "React", "Node.js", "PostgreSQL", "AWS"],
    images: [P("spirit-math-1.jpg"), P("spirit-math-2.jpg")],
    storeUrl: "https://spiritofmathcontest.com",
    storeLabel: "Open Site",
    category: "professional",
  },
  {
    name: "Victoria's Secret",
    description:
      "Official mobile shopping app for 70M+ customers — personalised LLM search, AR try-on features, loyalty integration, and seamless one-click checkout.",
    platform: "iOS & Android",
    tools: ["React Native", "Flutter", "Go", "Python", "FastAPI", "Pinecone", "FAISS", "AWS"],
    images: [P("vs-1.jpg"), P("vs-2.jpg"), P("vs-3.jpg"), P("vs-4.jpg")],
    storeUrl: "https://apps.apple.com/us/app/victorias-secret-bras-more/id336860594",
    storeLabel: "App Store",
    category: "professional",
  },
  {
    name: "Chase Mobile",
    description:
      "One of the largest mobile banking apps in the US — serving 50M+ customers with accounts, investing, P2P payments, and SWIFT ISO20022 messaging.",
    platform: "iOS & Android",
    tools: ["React Native", "Java", "Spring Boot", "Oracle DB", "SWIFT MT102/MT202", "ISO20022"],
    images: [P("chase-1.jpg"), P("chase-2.jpg"), P("chase-3.jpg"), P("chase-4.jpg")],
    storeUrl: "https://apps.apple.com/us/app/chase-mobile/id298867247",
    storeLabel: "App Store",
    category: "professional",
  },
  {
    name: "SWVL",
    description:
      "Mass-transit ride-sharing across Africa, the Middle East, and Pakistan — native iOS and Android apps with real-time booking, tracking, and in-app payments.",
    platform: "iOS & Android",
    tools: ["Swift", "SwiftUI", "Kotlin", "Jetpack Compose", "GraphQL", "GCP"],
    images: [P("swvl-1.jpg"), P("swvl-2.jpg"), P("swvl-3.jpg")],
    storeUrl: "https://play.google.com/store/apps/details?id=io.swvl.customer",
    storeLabel: "Google Play",
    category: "professional",
  },
  {
    name: "Rechat",
    description:
      "AI-powered real estate operating system — CRM, marketing automation, and transaction management platform for real estate teams and brokerages.",
    platform: "Web, AI",
    tools: ["React", "Node.js", "TypeScript", "AI/ML", "PostgreSQL", "AWS"],
    images: [P("rechat-1.jpg"), P("rechat-2.jpg")],
    storeUrl: "https://rechat.com",
    storeLabel: "Open Site",
    category: "professional",
  },
  {
    name: "EasyPaisa",
    description:
      "Pakistan's top mobile wallet — P2P transfers, bill payments, mobile top-ups, insurance, and microfinance for the unbanked population.",
    platform: "iOS & Android",
    tools: ["React Native", "Java", "Spring Boot", "PostgreSQL", "AWS"],
    images: [P("easypaisa-1.jpg"), P("easypaisa-2.jpg"), P("easypaisa-3.jpg"), P("easypaisa-4.jpg")],
    storeUrl: "https://play.google.com/store/apps/details?id=pk.com.telenor.phoenix",
    storeLabel: "Google Play",
    category: "professional",
  },
  {
    name: "UOB Digital Banking",
    description:
      "Mobile banking super-app for United Overseas Bank — accounts, transfers, wealth products, and SWIFT integration for Southeast Asian markets.",
    platform: "iOS & Android",
    tools: ["React Native", "Java", "Spring Boot", "Oracle DB", "ISO20022"],
    images: [P("uob-1.jpg"), P("uob-2.jpg"), P("uob-3.jpg"), P("uob-4.jpg")],
    storeUrl: "https://apps.apple.com/sg/app/uob-tmrw/id1049286296",
    storeLabel: "App Store",
    category: "professional",
  },
  {
    name: "Cheetay",
    description:
      "Pakistan's leading on-demand delivery app — native Android with advanced performance optimisation and security hardening against reverse-engineering.",
    platform: "Android",
    tools: ["Kotlin", "Android Native", "Jetpack", "REST APIs", "Firebase"],
    images: [],
    category: "professional",
  },
  {
    name: "SMACC V3",
    description:
      "Cloud-based ERP and accounting SaaS for SMEs across the Middle East — invoicing, payroll, VAT compliance, and multi-branch reporting.",
    platform: "Web",
    tools: ["Go", "Java", "Python", "React", "PostgreSQL", "Docker", "Kubernetes", "Jenkins"],
    images: [P("smacc-1.jpg")],
    storeUrl: "https://smacc.io",
    storeLabel: "Open Site",
    category: "professional",
  },
  {
    name: "3S POS",
    description:
      "Point-of-sale and inventory management system for retail chains — real-time stock sync, multi-branch reporting, and integrated payment processing.",
    platform: "Android",
    tools: ["Android Native", "Java", "SQLite", "Spring Boot", "REST"],
    images: [],
    category: "professional",
  },
  {
    name: "AySAP",
    description:
      "Enterprise HR and workforce management for the Middle East — payroll, attendance, leave management, and employee self-service portal.",
    platform: "iOS & Android",
    tools: ["Flutter", "Laravel", "MySQL", "AWS"],
    images: [],
    category: "professional",
  },
  {
    name: "MyPark",
    description:
      "Smart parking app for UAE — real-time spot availability, advance reservation, QR-code gate entry, and contactless payment.",
    platform: "iOS & Android",
    tools: ["Flutter", "Node.js", "PostgreSQL", "Stripe", "AWS"],
    images: [P("mypark-1.jpg"), P("mypark-2.jpg"), P("mypark-3.jpg"), P("mypark-4.jpg")],
    storeUrl: "https://apps.apple.com/us/app/mypark-parking/id982549968",
    storeLabel: "App Store",
    category: "professional",
  },
  {
    name: "CoCare",
    description:
      "Digital health companion for chronic disease management — medication reminders, symptom tracking, and telehealth consultations.",
    platform: "iOS & Android",
    tools: ["React Native", "Node.js", "Firebase", "AWS", "HL7"],
    images: [],
    category: "professional",
  },
  {
    name: "Almarkaz Almali",
    description:
      "Islamic finance and savings platform for Gulf users — Sharia-compliant investment products, portfolio tracking, and Zakat calculations.",
    platform: "iOS & Android",
    tools: ["Flutter", "Django", "PostgreSQL", "Azure"],
    images: [],
    category: "professional",
  },
  {
    name: "Alamakin",
    description:
      "Saudi real estate marketplace — property listings, virtual tours, mortgage calculator, and direct agent communication features.",
    platform: "iOS & Android",
    tools: ["React Native", "Node.js", "MongoDB", "GCP"],
    images: [],
    category: "professional",
  },
  {
    name: "My Tutor Lab",
    description:
      "EdTech platform connecting students with private tutors — live whiteboard sessions, session recordings, and integrated payment processing.",
    platform: "Web",
    tools: ["React", "Next.js", "Node.js", "WebRTC", "Stripe", "AWS"],
    images: [],
    category: "professional",
  },
  {
    name: "Shekinah",
    description:
      "Church community app — live-stream sermons, event calendar, giving portal, small group management, and prayer request tracking.",
    platform: "iOS & Android",
    tools: ["React Native", "Firebase", "Node.js", "Stripe"],
    images: [],
    category: "professional",
  },

  // ── Personal / SaaS ─────────────────────────────────────────────────────────
  {
    name: "Where I Spend",
    description:
      "Self-hosted AI expense tracker: drop in a receipt photo, PDF, Excel, link, voice note or text and it extracts and categorises every expense. Animated dashboard and map, Ask in English or Urdu, private share links, WhatsApp and tax reports, and a per-user MCP link.",
    platform: "Web, PWA, AI, MCP",
    tools: ["Next.js 15", "TypeScript", "PostgreSQL", "Python", "FastAPI", "Ollama", "Whisper", "OCR", "ECharts", "MCP"],
    images: [P("exptracker-1.jpg"), P("exptracker-2.jpg")],
    storeUrl: "https://wis.zulqurnainj.com",
    storeLabel: "Open App",
    category: "personal",
  },
  {
    name: "Notes",
    description:
      "Online notepad SaaS: write, organise in folders and categories, and share unlimited links. Lifetime plan adds export to PDF/Word/Markdown, format conversion and a private MCP link so Claude can read and write your notes.",
    platform: "Web, SaaS, MCP",
    tools: ["Next.js 15", "TypeScript", "PocketBase", "Tailwind CSS", "MCP", "pdfmake"],
    images: [P("notes-1.jpg"), P("notes-2.jpg")],
    storeUrl: "https://notes.zulqurnainj.com",
    storeLabel: "Open App",
    category: "personal",
  },
  {
    name: "Dfly",
    description:
      "Flight itinerary PDF mockup tool — search live schedules, pick a flight and download a polished, clearly marked sample PDF. Includes an MCP server so AI assistants can generate samples.",
    platform: "Web, MCP",
    tools: ["FastAPI", "Python", "PocketBase", "Nginx", "MCP"],
    images: [P("dfly-1.jpg")],
    storeUrl: "https://dfly.zulqurnainj.com",
    storeLabel: "Open App",
    category: "personal",
  },
  {
    name: "ZCraper",
    description:
      "Web scraping API with Cloudflare bypass, JS rendering, proxy rotation, and gRPC + REST endpoints. Built for reliability at scale.",
    platform: "API, Backend",
    tools: ["Python", "FastAPI", "gRPC", "Playwright", "Rotating Proxies"],
    images: [],
    category: "personal",
  },
  {
    name: "Delete All Messages",
    description:
      "Chrome extension to bulk-delete all DMs in Facebook Messenger with one click — 1000+ active users on Chrome Web Store.",
    platform: "Chrome Extension",
    tools: ["JavaScript", "Chrome Extension API", "Manifest V3"],
    images: [P("delete-msgs-1.jpg"), P("delete-msgs-2.jpg"), P("delete-msgs-3.jpg"), P("delete-msgs-4.jpg")],
    storeUrl: "https://chromewebstore.google.com/detail/delete-all-messages-by-z/dpdlkdbgehhejkfpclhgdbaeahikfnof",
    storeLabel: "Chrome Store",
    category: "personal",
  },
];

const platformColor = (p: string) => {
  if (p.includes("AI")) return "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400";
  if (p.includes("SaaS")) return "bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-400";
  if (p.includes("API")) return "bg-teal-100 text-teal-800 dark:bg-teal-900/30 dark:text-teal-400";
  if (p === "Android") return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400";
  if (p.includes("iOS") && p.includes("Android")) return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400";
  if (p.includes("iOS")) return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400";
  if (p === "Web") return "bg-sky-100 text-sky-800 dark:bg-sky-900/30 dark:text-sky-400";
  if (p.includes("Chrome")) return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400";
  return "bg-olive-200 text-olive-700 dark:bg-olive-800/40 dark:text-olive-300";
};

export function ProjectsSection({ locale }: { locale: Locale }) {
  const t = translator(locale, indonesian);
  const professional = projects.filter((p) => p.category === "professional");
  const personal = projects.filter((p) => p.category === "personal");

  return (
    <div className="flex flex-col gap-10 w-full">
      <h2 className="font-semibold text-sm text-olive-600 dark:text-olive-400 uppercase tracking-wider">
        {t("Projects")}
      </h2>

      {/* Professional */}
      <div className="flex flex-col gap-4">
        <p className="text-xs font-mono text-olive-600 dark:text-olive-400 uppercase tracking-widest">
          {t("Professional, Client Work")}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {professional.map((project) => (
            <ProjectCard key={project.name} project={project} t={t} />
          ))}
        </div>
      </div>

      {/* Personal / SaaS */}
      <div className="flex flex-col gap-4">
        <p className="text-xs font-mono text-olive-600 dark:text-olive-400 uppercase tracking-widest">
          {t("Personal, SaaS, Open Source")}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {personal.map((project) => (
            <ProjectCard key={project.name} project={project} t={t} />
          ))}
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project, t }: { project: Project; t: Translate }) {
  return (
    <div className="card-3d flex flex-col rounded-xl overflow-hidden border border-olive-200 dark:border-olive-800 bg-white dark:bg-olive-950 hover:border-olive-400 dark:hover:border-olive-600 transition-colors duration-200">
      {/* Image slider */}
      <ImageSlider
        images={project.images}
        alt={project.name}
        labels={{
          screenshot: t("screenshot"),
          enlarge: t("click to enlarge"),
          close: t("Close"),
          previous: t("Previous image"),
          next: t("Next image"),
          goTo: t("Go to image"),
        }}
      />

      {/* Info */}
      <div className="flex flex-col gap-2 p-3 grow">
        <div className="flex items-start gap-2 flex-wrap">
          <span className="font-semibold text-sm text-olive-800 dark:text-olive-100">
            {project.name}
          </span>
          <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium shrink-0 ${platformColor(project.platform)}`}>
            {t(project.platform)}
          </span>
        </div>

        <p className="text-xs text-olive-600 dark:text-olive-400 leading-relaxed line-clamp-2 grow">
          {t(project.description)}
        </p>

        <div className="flex flex-wrap gap-1 mt-0.5">
          {project.tools.slice(0, 5).map((tool) => (
            <span
              key={tool}
              className="text-[10px] bg-olive-100 dark:bg-olive-800 text-olive-600 dark:text-olive-300 px-1.5 py-0.5 rounded font-mono"
            >
              {tool}
            </span>
          ))}
          {project.tools.length > 5 && (
            <span className="text-[10px] text-olive-600 dark:text-olive-400 px-1 py-0.5">
              +{project.tools.length - 5}
            </span>
          )}
        </div>

        {/* Open Project button */}
        {project.storeUrl && (
          <a
            href={project.storeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center justify-center gap-1.5 w-full text-xs font-semibold px-3 py-2 rounded-lg bg-olive-800 dark:bg-olive-100 text-olive-100 dark:text-olive-900 hover:bg-olive-700 dark:hover:bg-olive-200 transition-colors"
          >
            {t(project.storeLabel ?? "Open Project")}
            <svg className="size-3" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
            </svg>
          </a>
        )}
      </div>
    </div>
  );
}
