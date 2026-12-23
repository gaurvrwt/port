import Link from "next/link";
import type { ReactNode } from "react";

export function ButtonLink({ href, children, subtle = false }: { href: string; children: ReactNode; subtle?: boolean }) {
  return (
    <Link href={href} className={`inline-flex min-h-11 items-center justify-center rounded-md px-5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${subtle ? "border border-line hover:border-accent" : "bg-ink text-canvas hover:bg-accent hover:text-white"}`}>
      {children}
    </Link>
  );
}
