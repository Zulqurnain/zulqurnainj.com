import { MobileDeveloperView, mobileDeveloperMetadata } from "@/views/MobileDeveloperView";

export const metadata = mobileDeveloperMetadata("id");

export default function MobileDeveloperPage() {
  return <MobileDeveloperView locale="id" />;
}
