import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { WorkHighlightCard } from "@/features/projects/work-highlight-card";
import { getWorkHighlights } from "@/lib/data";

export async function FeaturedProjects() {
  const items = await getWorkHighlights();
  return <section className="border-b border-line py-16"><Container><div className="flex flex-wrap items-end justify-between gap-4"><div><p className="eyebrow">Selected work</p><h2 className="section-title">Project experience</h2></div><Link href="/projects" className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline">All work <ArrowRight size={15} /></Link></div>{items.length > 0 && <div className="mt-8 grid gap-4 sm:grid-cols-2">{items.slice(0, 4).map((item) => <WorkHighlightCard key={item.title} item={item} />)}</div>}</Container></section>;
}
