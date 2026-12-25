import type { Metadata } from "next";
import { SiteDocument } from "@/components/SiteDocument";
import { siteMetadata } from "@/lib/siteMetadata";
import "../globals.css";

export const metadata: Metadata = siteMetadata("en");

export default function EnglishLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <SiteDocument locale="en">{children}</SiteDocument>;
}
