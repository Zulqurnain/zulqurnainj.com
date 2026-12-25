import { WebDeveloperView, webDeveloperMetadata } from "@/views/WebDeveloperView";

export const metadata = webDeveloperMetadata("id");

export default function WebDeveloperPage() {
  return <WebDeveloperView locale="id" />;
}
