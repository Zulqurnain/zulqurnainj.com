import { ServicesView, servicesMetadata } from "@/views/ServicesView";

export const metadata = servicesMetadata("id");

export default function ServicesPage() {
  return <ServicesView locale="id" />;
}
