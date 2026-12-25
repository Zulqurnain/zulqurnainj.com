import { SaasView, saasMetadata } from "@/views/SaasView";

export const metadata = saasMetadata("en");

export default function SaasPage() {
  return <SaasView locale="en" />;
}
