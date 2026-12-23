import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types/content";
import { Tag } from "@/components/ui/tag";

export function ProjectCard({ project }: { project: Project }) {
  return <Link href={`/projects/${project.slug}`} className="group block rounded-lg border border-line p-6 transition-colors hover:border-accent"><div className="flex items-start justify-between gap-4"><div><p className="text-xs font-medium uppercase tracking-wider text-accent">Project</p><h2 className="mt-2 text-xl font-semibold">{project.name}</h2></div><ArrowUpRight size={18} className="text-muted transition-colors group-hover:text-accent" /></div><p className="mt-3 leading-7 text-muted">{project.summary}</p><div className="mt-5 flex flex-wrap gap-2">{project.technologies.map((technology) => <Tag key={technology}>{technology}</Tag>)}</div></Link>;
}
