import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/container";

export default function NotFound() { return <Container className="flex min-h-[60vh] flex-col items-start justify-center py-16"><p className="eyebrow">404 · Page not found</p><h1 className="page-title mt-3">That page isn’t here.</h1><p className="mt-4 text-muted">The link may be old, or the page may have moved.</p><Link href="/" className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline"><ArrowLeft size={16} /> Back home</Link></Container>; }
