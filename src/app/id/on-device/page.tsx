import { OnDeviceView, onDeviceMetadata } from "@/views/OnDeviceView";

export const metadata = onDeviceMetadata("id");

export default function OnDevicePage() {
  return <OnDeviceView locale="id" />;
}
