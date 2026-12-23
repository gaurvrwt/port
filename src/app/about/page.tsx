import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { getProfile } from "@/lib/data";
import { ExperienceTimeline } from "@/features/about/experience-timeline";

export const metadata: Metadata = { title: "About", description: "About Gaurav Singh Rawat, software developer." };
export default async function AboutPage() {
  const profile = await getProfile();
  return <><Container className="py-16 sm:py-20"><p className="eyebrow">About</p><h1 className="page-title">A developer interested in the full picture.</h1><p className="mt-7 max-w-2xl text-lg leading-8 text-muted">{profile.shortBio}</p><div className="mt-14 grid gap-10 border-t border-line pt-8 sm:grid-cols-2"><section><h2 className="text-sm font-semibold uppercase tracking-wider text-muted">Experience</h2><p className="mt-3 text-xl font-medium">{profile.experience}</p></section><section><h2 className="text-sm font-semibold uppercase tracking-wider text-muted">Education</h2><p className="mt-3 text-xl font-medium">{profile.education}</p></section></div><ExperienceTimeline /></Container></>;
}
