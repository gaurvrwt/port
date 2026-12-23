import { Container } from "@/components/ui/container";
import { getProfile } from "@/lib/data";

export async function SkillsSection() {
  const profile = await getProfile();
  return <section className="border-b border-line py-16"><Container><p className="eyebrow">Toolbox</p><h2 className="section-title">Core technologies</h2><dl className="mt-7 grid gap-3 sm:grid-cols-3">{profile.skillGroups.map((group) => <div key={group.area} className="border-t border-line pt-3"><dt className="text-sm text-muted">{group.area}</dt><dd className="mt-1 text-sm font-medium">{group.technologies.join(" · ")}</dd></div>)}</dl></Container></section>;
}
