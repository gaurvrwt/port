import { ArrowRight, Network } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { getProfile } from "@/lib/data";
import { Portrait } from "@/features/home/portrait";

export async function Hero() {
  const profile = await getProfile();
  return <section className="hero-surface border-b border-line"><Container className="grid gap-10 py-16 sm:gap-12 sm:py-24 md:grid-cols-[minmax(0,1fr)_17rem] md:items-center"><div><p className="mb-5 text-sm font-medium uppercase tracking-[0.16em] text-accent">{profile.role} · India</p><h1 className="max-w-3xl text-5xl font-semibold leading-[1.05] tracking-tight sm:text-7xl">Building useful digital experiences.</h1><p className="mt-7 max-w-2xl text-lg leading-8 text-muted">{profile.shortBio}</p><div className="mt-9 flex flex-wrap gap-3"><ButtonLink href="/projects">Explore projects <ArrowRight className="ml-2" size={16} /></ButtonLink><ButtonLink href="/contact" subtle>Get in touch</ButtonLink></div><p className="mt-7 flex max-w-2xl items-start gap-2.5 text-sm leading-6 text-muted"><Network className="mt-0.5 shrink-0 text-accent" size={17} aria-hidden="true" />{profile.currentLearning}</p></div><div className="flex justify-center md:justify-end"><Portrait src={profile.portrait} alt={profile.portraitAlt} /></div></Container></section>;
}
