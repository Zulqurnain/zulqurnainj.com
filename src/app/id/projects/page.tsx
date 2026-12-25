import { ProjectsView, projectsMetadata } from "@/views/ProjectsView";

export const metadata = projectsMetadata("id");

export default function ProjectsPage() {
  return <ProjectsView locale="id" />;
}
