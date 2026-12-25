"use client";

import type React from "react";
import { motion, type Variants } from "framer-motion";
import { translator, type Locale, type Translate } from "@/i18n";
import { saas } from "@/i18n/id/saas";

type Tool = {
  id: string;
  name: string;
  tagline: string;
  icon: React.ReactNode;
  image: string;
  href?: string;
  badge: "Live" | "Beta" | "Coming Soon";
};

const ArrowIcon = () => (
  <svg className="size-3.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 8h10M9 4l4 4-4 4" />
  </svg>
);

const tools: Tool[] = [
  {
    id: "dummyflights",
    name: "Dfly",
    tagline: "Itinerary PDF Mockups, MCP",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80",
    icon: (
      <svg viewBox="0 0 40 40" className="size-8" fill="none">
        <rect width="40" height="40" rx="10" fill="#fef3c7" />
        <path d="M20 9l2 9 7 4-7 1-2 8-2-8-7-1 7-4z" fill="#d97706" />
        <path d="M11 31h18" stroke="#fbbf24" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
    href: "https://dfly.zulqurnainj.com",
    badge: "Live",
  },
  {
    id: "prompt-health-checker",
    name: "Prompt Health Checker",
    tagline: "Score, Analyze, Strengthen",
    image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?auto=format&fit=crop&w=800&q=80",
    icon: (
      <svg viewBox="0 0 40 40" className="size-8" fill="none">
        <rect width="40" height="40" rx="10" fill="#fef3c7" />
        <rect x="8" y="9" width="16" height="20" rx="2" stroke="#d97706" strokeWidth="1.8" />
        <path d="M12 14h8M12 18h8M12 22h5" stroke="#fbbf24" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="29" cy="28" r="7" fill="#22c55e" />
        <path d="M26 28l2 2 4-4" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    href: "https://github.com/Zulqurnain/prompt-health-checker",
    badge: "Live",
  },
  {
    id: "text-to-leads",
    name: "Text To Leads Extractor",
    tagline: "Paste, Extract, Connect",
    image: "https://images.unsplash.com/photo-1596526131083-e8c633c948d2?auto=format&fit=crop&w=800&q=80",
    icon: (
      <svg viewBox="0 0 40 40" className="size-8" fill="none">
        <rect width="40" height="40" rx="10" fill="#fef3c7" />
        <rect x="8" y="10" width="18" height="22" rx="2" stroke="#d97706" strokeWidth="1.8" />
        <path d="M12 16h10M12 20h10M12 24h6" stroke="#fbbf24" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="30" cy="14" r="5" fill="#fbbf24" />
        <path d="M28 14h4M30 12v4" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    href: "https://github.com/Zulqurnain/text-to-leads-extractor",
    badge: "Live",
  },
  {
    id: "exptracker",
    name: "Where I Spend",
    tagline: "Upload, Extract, Ask, Share",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=80",
    icon: (
      <svg viewBox="0 0 40 40" className="size-8" fill="none">
        <rect width="40" height="40" rx="10" fill="#fef3c7" />
        <rect x="9" y="7" width="16" height="24" rx="2" stroke="#d97706" strokeWidth="1.8" />
        <path d="M13 13h8M13 17h8M13 21h5" stroke="#fbbf24" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="29" cy="28" r="7" fill="#059669" />
        <path d="M29 24.5v7M31 26c-.5-.7-1.2-1-2-1-1.1 0-2 .6-2 1.5s.9 1.3 2 1.5 2 .6 2 1.5-.9 1.5-2 1.5c-.8 0-1.6-.3-2-1" stroke="#fff" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    ),
    href: "https://wis.zulqurnainj.com",
    badge: "Live",
  },
  {
    id: "notes",
    name: "Notes",
    tagline: "Write, Organise, Share, MCP",
    image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=800&q=80",
    icon: (
      <svg viewBox="0 0 40 40" className="size-8" fill="none">
        <rect width="40" height="40" rx="10" fill="#fef3c7" />
        <rect x="8" y="8" width="18" height="22" rx="2" stroke="#d97706" strokeWidth="1.8" />
        <path d="M12 14h10M12 18h10M12 22h6" stroke="#fbbf24" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="30" cy="29" r="6" fill="#d97706" />
        <path d="M27.5 29h5M30 26.5v5" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
    href: "https://notes.zulqurnainj.com",
    badge: "Live",
  },
];

const badgeStyles: Record<Tool["badge"], string> = {
  Live: "bg-emerald-700 text-white",
  Beta: "bg-blue-600 text-white",
  "Coming Soon": "bg-stone-200 text-stone-600 dark:bg-olive-800 dark:text-olive-300",
};

const containerVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number] } },
};

function ToolCard({ tool, t }: { tool: Tool; t: Translate }) {
  const isLive = tool.badge === "Live";

  const card = (
    <motion.div
      variants={cardVariants}
      whileHover={isLive ? { y: -7, transition: { duration: 0.2 } } : {}}
      className={[
        "group relative flex flex-col rounded-2xl overflow-hidden border h-[300px]",
        "transition-shadow duration-200",
        isLive
          ? "border-amber-200 dark:border-amber-900/60 hover:shadow-xl hover:shadow-amber-100/60 dark:hover:shadow-amber-900/20 cursor-pointer"
          : "border-stone-200 dark:border-olive-800",
      ].join(" ")}
    >
      {/* Preview image */}
      <div className="relative h-[165px] shrink-0 overflow-hidden bg-stone-100 dark:bg-olive-800">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={tool.image}
          alt={`${tool.name} — ${t("preview")}`}
          className={[
            "w-full h-full object-cover transition-transform duration-500",
            "group-hover:scale-105",
            !isLive ? "grayscale opacity-70" : "",
          ].join(" ")}
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
        {/* Badge */}
        <span className={`absolute top-2.5 right-2.5 text-[10px] font-bold px-2 py-0.5 rounded-full ${badgeStyles[tool.badge]}`}>
          {t(tool.badge)}
        </span>
      </div>

      {/* Info area */}
      <div className="flex flex-col flex-1 gap-2 px-4 py-3 bg-white dark:bg-olive-950">
        <div className="flex items-center gap-2.5">
          <div className="rounded-lg border border-amber-100 dark:border-amber-900/40 bg-amber-50 dark:bg-amber-950/40 p-1 shrink-0">
            {tool.icon}
          </div>
          <h3 className="font-semibold text-stone-900 dark:text-olive-100 text-sm leading-snug">
            {tool.name}
          </h3>
        </div>
        <p className="text-[11px] font-medium text-amber-700 dark:text-amber-500 uppercase tracking-wider font-mono">
          {t(tool.tagline)}
        </p>
        <div className="mt-auto">
          {isLive ? (
            <span className="flex items-center gap-1.5 text-xs font-semibold text-amber-700 dark:text-amber-400 group-hover:gap-2.5 transition-all duration-150">
              {t("Open Tool")} <ArrowIcon />
            </span>
          ) : (
            <span className="text-[10px] text-stone-400 dark:text-olive-400 italic">{t("Coming Soon")}</span>
          )}
        </div>
      </div>

      {/* Amber glow bottom border on hover */}
      {isLive && (
        <div className="absolute bottom-0 left-4 right-4 h-0.5 rounded-full bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-300 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
      )}
    </motion.div>
  );

  if (isLive && tool.href) {
    return (
      <a href={tool.href} target="_blank" rel="noopener noreferrer" className="block">
        {card}
      </a>
    );
  }
  return card;
}

export function SaasToolsGrid({ locale }: { locale: Locale }) {
  const t = translator(locale, saas);
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
    >
      {tools.map((tool) => (
        <ToolCard key={tool.id} tool={tool} t={t} />
      ))}
    </motion.div>
  );
}
