import type { Metadata } from "next";
import { ProjectList } from "@/features/projects/project-list";

export const metadata: Metadata = { title: "Projects", description: "Selected projects by Gaurav Singh Rawat." };
export default function ProjectsPage() { return <ProjectList />; }
