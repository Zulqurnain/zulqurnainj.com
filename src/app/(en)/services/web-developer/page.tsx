import { WebDeveloperView, webDeveloperMetadata } from "@/views/WebDeveloperView";

export const metadata = webDeveloperMetadata("en");

export default function WebDeveloperPage() {
  return <WebDeveloperView locale="en" />;
}
