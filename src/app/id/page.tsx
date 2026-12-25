import { HomeView, homeMetadata } from "@/views/HomeView";

export const metadata = homeMetadata("id");

export default function HomePage() {
  return <HomeView locale="id" />;
}
