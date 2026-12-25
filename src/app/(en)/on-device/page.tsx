import { OnDeviceView, onDeviceMetadata } from "@/views/OnDeviceView";

export const metadata = onDeviceMetadata("en");

export default function OnDevicePage() {
  return <OnDeviceView locale="en" />;
}
