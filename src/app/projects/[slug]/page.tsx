import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Tag } from "@/components/ui/tag";
import { getProjectBySlug, getProjects } from "@/lib/data";

export async function generateStaticParams() { return (await getProjects()).map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const project = await getProjectBySlug((await params).slug);
  return project ? { title: project.name, description: project.summary } : { title: "Project not found" };
}
export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const project = await getProjectBySlug((await params).slug);
  if (!project) notFound();
  return <Container className="py-16 sm:py-20"><Link href="/projects" className="inline-flex items-center gap-2 text-sm text-muted hover:text-accent"><ArrowLeft size={15} /> All projects</Link><p className="eyebrow mt-12">Project</p><h1 className="page-title">{project.name}</h1><p className="mt-5 max-w-2xl text-lg leading-8 text-muted">{project.summary}</p><div className="mt-8 flex flex-wrap gap-2">{project.technologies.map((technology) => <Tag key={technology}>{technology}</Tag>)}</div><article className="prose-copy mt-12 max-w-2xl">{project.description}</article></Container>;
}
