import Link from "next/link";
import { ArrowDown, ArrowRight, Network } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { getProfile } from "@/lib/data";

export async function Hero() {
  const profile = await getProfile();
  return <section className="hero-surface border-b border-line"><Container className="grid gap-12 py-20 sm:py-28 md:grid-cols-[1fr_auto] md:items-end"><div><p className="mb-5 text-sm font-medium uppercase tracking-[0.16em] text-accent">{profile.role} · India</p><h1 className="max-w-3xl text-5xl font-semibold leading-[1.05] tracking-tight sm:text-7xl">Building useful digital experiences.</h1><p className="mt-7 max-w-2xl text-lg leading-8 text-muted">{profile.shortBio}</p><div className="mt-9 flex flex-wrap gap-3"><ButtonLink href="/projects">Explore projects <ArrowRight className="ml-2" size={16} /></ButtonLink><ButtonLink href="/contact" subtle>Get in touch</ButtonLink></div><p className="mt-7 flex max-w-2xl items-start gap-2.5 text-sm leading-6 text-muted"><Network className="mt-0.5 shrink-0 text-accent" size={17} aria-hidden="true" />{profile.currentLearning}</p></div><Link href="#about" aria-label="Scroll to about section" className="hidden h-11 w-11 items-center justify-center rounded-full border border-line text-muted transition-colors hover:text-accent md:flex"><ArrowDown size={18} /></Link></Container></section>;
}
