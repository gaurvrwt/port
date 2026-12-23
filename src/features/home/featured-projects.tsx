import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { getFeaturedProjects } from "@/lib/data";

export async function FeaturedProjects() {
  const projects = await getFeaturedProjects();
  return <section className="border-b border-line py-16"><Container><div className="flex flex-wrap items-end justify-between gap-4"><div><p className="eyebrow">Selected work</p><h2 className="section-title">Featured projects</h2></div><Link href="/projects" className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline">All projects <ArrowRight size={15} /></Link></div>{projects.length ? <div className="mt-8 grid gap-4 sm:grid-cols-2">{projects.map((project) => <Link key={project.slug} href={`/projects/${project.slug}`} className="rounded-lg border border-line p-6 transition-colors hover:border-accent"><h3 className="text-lg font-semibold">{project.name}</h3><p className="mt-2 text-sm leading-6 text-muted">{project.summary}</p></Link>)}</div> : <div className="mt-8"><Card><p className="font-medium">Projects coming soon</p><p className="mt-2 text-sm text-muted">I’m preparing a few examples of my work. Check back soon.</p></Card></div>}</Container></section>;
}
