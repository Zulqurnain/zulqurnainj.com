import { OfflineView, offlineMetadata } from "@/views/OfflineView";

export const metadata = offlineMetadata("en");

export default function OfflinePage() {
  return <OfflineView locale="en" />;
}
