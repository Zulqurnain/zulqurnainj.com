import { MobileDeveloperView, mobileDeveloperMetadata } from "@/views/MobileDeveloperView";

export const metadata = mobileDeveloperMetadata("en");

export default function MobileDeveloperPage() {
  return <MobileDeveloperView locale="en" />;
}
