import { OfflineView, offlineMetadata } from "@/views/OfflineView";

export const metadata = offlineMetadata("id");

export default function OfflinePage() {
  return <OfflineView locale="id" />;
}
