import type { WorkHighlight } from "@/types/content";
import { Card } from "@/components/ui/card";
import { Tag } from "@/components/ui/tag";

export function WorkHighlightCard({ item }: { item: WorkHighlight }) {
  return <Card><h3 className="text-lg font-semibold tracking-tight">{item.title}</h3><p className="mt-3 text-sm leading-6 text-muted">{item.description}</p><ul aria-label="Technologies used" className="mt-5 flex flex-wrap gap-2">{item.technologies.map((technology) => <li key={technology}><Tag>{technology}</Tag></li>)}</ul></Card>;
}
