import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { getProfile } from "@/lib/data";

export async function AboutSection() {
  const profile = await getProfile();
  return <section id="about" className="border-b border-line py-16"><Container className="grid gap-7 sm:grid-cols-[1fr_2fr] sm:gap-12"><p className="eyebrow">A little about me</p><div><h2 className="section-title">Curious about the whole stack.</h2><p className="mt-5 leading-7 text-muted">{profile.shortBio}</p><Link href="/about" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline">More about me <ArrowRight size={15} /></Link></div></Container></section>;
}
