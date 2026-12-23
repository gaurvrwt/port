import { Container } from "@/components/ui/container";
import { WorkHighlightCard } from "@/features/projects/work-highlight-card";
import { getWorkHighlights } from "@/lib/data";

export async function ProjectList() {
  const items = await getWorkHighlights();
  return <Container className="py-16 sm:py-20"><p className="eyebrow">Selected work</p><h1 className="page-title">Project experience</h1><p className="mt-5 max-w-xl leading-7 text-muted">A few areas I’ve worked in across full-stack development, manufacturing, and real-time data.</p>{items.length > 0 && <div className="mt-10 grid gap-4 sm:grid-cols-2">{items.map((item) => <WorkHighlightCard key={item.title} item={item} />)}</div>}</Container>;
}
