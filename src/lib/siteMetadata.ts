import type { Metadata } from "next";
import { translator, type Locale } from "@/i18n";
import { common } from "@/i18n/id/common";
import { absolute, alternates, BASE } from "./pageMetadata";

export function siteMetadata(locale: Locale): Metadata {
  const t = translator(locale, common);
  return {
    metadataBase: new URL(BASE),

    title: {
      default: "Zulqurnain Haider — Senior Full Stack Developer (Gen AI)",
      template: "%s",
    },

    description:
      t("Zulqurnain Haider — Senior Full Stack Developer (Gen AI). I build production mobile apps, full-stack web systems, and private on-device AI that runs on the phone — your data never leaves the device."),

    keywords: [
      "Zulqurnain Haider",
      "Zulqurnain",
      "zulqurnainjj",
      "Zulqurnain developer",
      "Top Pakistani developer",
      "Pakistani software engineer",
      "Pakistani traveler",
      "nomad software engineer",
      "Software Engineer Pakistan",
      "AI Mobile Engineer Pakistan",
      "On-Device AI Engineer",
      "React Native developer Pakistan",
      "Flutter developer Pakistan",
      "Mobile developer Pakistan",
      "iOS developer Pakistan",
      "Android developer Pakistan",
      "AI developer Pakistan",
      "RAG developer",
      "LLM engineer",
      "Go developer",
      "Python developer",
      "Next.js developer Pakistan",
      "remote developer Pakistan",
      "hire Pakistani developer",
      "open source developer Pakistan",
      "offLLama",
      "Pakistani maker",
    ],

    authors: [{ name: "Zulqurnain Haider", url: BASE }],
    creator: "Zulqurnain Haider",
    publisher: "Zulqurnain Haider",

    alternates: { canonical: absolute(locale, "/"), languages: alternates("/") },

    openGraph: {
      type: "website",
      url: absolute(locale, "/"),
      siteName: "Zulqurnain Haider",
      title: "Zulqurnain Haider — Senior Full Stack Developer (Gen AI)",
      description:
        t("Senior Full Stack Developer (Gen AI). I build production mobile apps, full-stack web systems, and private on-device AI that runs on the phone — your data never leaves the device."),
      images: [
        {
          url: "/og-image.jpg",
          width: 1200,
          height: 630,
          alt: "Zulqurnain Haider — Senior Full Stack Developer (Gen AI)",
        },
      ],
      locale: locale === "id" ? "id_ID" : "en_US",
    },

    twitter: {
      card: "summary_large_image",
      title: "Zulqurnain Haider — Senior Full Stack Developer (Gen AI)",
      description:
        t("Senior Full Stack Developer (Gen AI). I build production mobile apps, full-stack web systems, and private on-device AI that runs on the phone — your data never leaves the device."),
      images: ["/og-image.jpg"],
      creator: "@zulqurnainjj",
      site: "@zulqurnainjj",
    },

    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },

    verification: {
      google: "E9mUfadeeeWGT_c7zGloZ9OrWsBDLfqtabxo436Suj4",
    },

    category: "technology",

    // Saved to a Home Screen, the site opens without the bar of the browser.
    manifest: locale === "id" ? "/id/manifest.json" : "/manifest.json",
    appleWebApp: { capable: true, title: "Zulqurnain", statusBarStyle: "default" },
    other: { "apple-mobile-web-app-capable": "yes" },
  };
}

export function structuredData(locale: Locale) {
  const t = translator(locale, common);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${BASE}/#person`,
        name: "Zulqurnain Haider",
        alternateName: ["Zulqurnain", "zulqurnainjj", "ZulqurnainJJ"],
        url: BASE,
        image: {
          "@type": "ImageObject",
          url: `${BASE}/og-image.jpg`,
          width: 1200,
          height: 630,
        },
        jobTitle: "Senior Full Stack Developer (Gen AI)",
        description:
          t("Senior Full Stack Developer (Gen AI) building production mobile apps, full-stack web systems, and private on-device AI that runs on the phone — your data never leaves the device. React Native, Flutter, NestJS, Go, Python, AI/RAG."),
        nationality: { "@type": "Country", name: "Pakistan" },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Jakarta",
          addressCountry: "ID",
        },
        email: "zulqurnainjj@gmail.com",
        sameAs: [
          "https://github.com/zulqurnain",
          "https://linkedin.com/in/zulqurnainj",
          "https://instagram.com/zjnomad",
          "https://fb.com/zjnomad",
          "https://medium.com/@zulqurnainjj",
          "https://linktr.ee/zulqurnainjj",
          "https://stackexchange.com/users/11459153/zulqurnain-haider",
        ],
        knowsAbout: [
          "React Native", "Flutter", "iOS Development", "Android Development",
          "Go", "Python", "TypeScript", "Next.js", "React", "Angular", "NestJS",
          "AI", "RAG", "Agentic AI", "LLM", "OpenAI", "Claude API", "Machine Learning",
          "AWS", "Kubernetes", "Docker", "DevOps",
          "SWIFT ISO20022", "Fintech", "Mobile Development", "On-Device AI Development",
        ],
        worksFor: {
          "@type": "Organization",
          name: "Independent / Freelance",
        },
      },
      {
        "@type": "WebSite",
        "@id": `${BASE}/#website`,
        url: BASE,
        name: "Zulqurnain Haider",
        description: t("Personal site of Zulqurnain Haider — Senior Full Stack Developer (Gen AI) shipping private on-device AI"),
        author: { "@id": `${BASE}/#person` },
        inLanguage: ["en-US", "id-ID"],
        potentialAction: {
          "@type": "SearchAction",
          target: { "@type": "EntryPoint", urlTemplate: `${BASE}/?q={search_term_string}` },
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };
}
