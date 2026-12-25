import type { Metadata } from "next";
import { SiteDocument } from "@/components/SiteDocument";
import { siteMetadata } from "@/lib/siteMetadata";
import "../globals.css";

export const metadata: Metadata = siteMetadata("id");

export default function IndonesianLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <SiteDocument locale="id">{children}</SiteDocument>;
}
