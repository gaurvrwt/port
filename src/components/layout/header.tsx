import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { getProfile } from "@/lib/data";

const navItems = [{ href: "/projects", label: "Projects" }, { href: "/about", label: "About" }, { href: "/contact", label: "Contact" }];

export async function Header() {
  const profile = await getProfile();
  return (
    <header className="border-b border-line">
      <Container className="flex min-h-18 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 font-semibold tracking-tight"><Image src="/brand-mark.svg" alt="" width={34} height={34} priority />{profile.name}</Link>
        <nav aria-label="Main navigation" className="flex items-center gap-4 sm:gap-7">
          {navItems.map((item) => <Link key={item.href} href={item.href} className="text-sm text-muted transition-colors hover:text-ink">{item.label}</Link>)}
          <a href={profile.resume} target="_blank" rel="noreferrer" className="hidden items-center gap-1 text-sm font-medium text-accent sm:inline-flex">Resume <ArrowUpRight size={15} aria-hidden="true" /></a>
        </nav>
      </Container>
    </header>
  );
}
