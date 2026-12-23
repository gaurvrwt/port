import { Container } from "@/components/ui/container";
import { getExperience } from "@/lib/data";

export async function ExperienceTimeline() {
  const roles = await getExperience();
  return <section className="mt-20 border-t border-line pt-12"><Container className="px-0"><p className="eyebrow">Developer journey</p><h2 className="section-title">Experience</h2><ol className="mt-10">{roles.map((role) => <li key={`${role.company}-${role.period}`} className="grid gap-5 border-t border-line py-8 sm:grid-cols-[11rem_1fr] sm:gap-10"><div><p className="text-sm font-medium">{role.period}</p><p className="mt-1 text-sm text-muted">{role.location}</p></div><div><h3 className="text-lg font-semibold">{role.role}</h3><p className="mt-1 text-sm text-accent">{role.company}</p><ul className="mt-5 space-y-3">{role.highlights.map((highlight) => <li key={highlight} className="relative pl-5 text-sm leading-6 text-muted before:absolute before:left-0 before:top-[0.65rem] before:h-1 before:w-1 before:rounded-full before:bg-accent">{highlight}</li>)}</ul></div></li>)}</ol></Container></section>;
}
