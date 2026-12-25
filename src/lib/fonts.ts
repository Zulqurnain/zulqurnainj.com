import { Schibsted_Grotesk, IM_Fell_Great_Primer, Sono } from "next/font/google";

const grotesk = Schibsted_Grotesk({ subsets: ["latin"], variable: "--font-grotesk", display: "swap" });
const fell    = IM_Fell_Great_Primer({ subsets: ["latin"], variable: "--font-fell", style: ["normal", "italic"], weight: "400", display: "swap" });
const sono    = Sono({ subsets: ["latin"], variable: "--font-sono", display: "swap" });

export const fontClasses = `${grotesk.variable} ${fell.variable} ${sono.variable}`;
