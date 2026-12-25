import { SaasView, saasMetadata } from "@/views/SaasView";

export const metadata = saasMetadata("id");

export default function SaasPage() {
  return <SaasView locale="id" />;
}
