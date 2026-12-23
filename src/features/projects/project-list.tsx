import { Container } from "@/components/ui/container";
import { ProjectCard } from "@/features/projects/project-card";
import { getProjects } from "@/lib/data";

export async function ProjectList() {
  const projects = await getProjects();
  return <Container className="py-16 sm:py-20"><p className="eyebrow">Selected work</p><h1 className="page-title">Projects</h1><p className="mt-5 max-w-xl leading-7 text-muted">A selection of things I’ve built and the problems behind them.</p>{projects.length ? <div className="mt-10 grid gap-4 sm:grid-cols-2">{projects.map((project) => <ProjectCard key={project.slug} project={project} />)}</div> : <div className="mt-10 rounded-lg border border-dashed border-line px-6 py-10"><h2 className="font-semibold">Projects coming soon</h2><p className="mt-2 text-sm text-muted">There are no public projects here yet. I’ll add them as they’re ready to share.</p></div>}</Container>;
}
