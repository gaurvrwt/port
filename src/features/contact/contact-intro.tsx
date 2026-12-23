import { Container } from "@/components/ui/container";
import { ContactLinks } from "@/features/contact/contact-links";
import { getProfile } from "@/lib/data";

export async function ContactIntro() {
  const profile = await getProfile();
  return <Container className="py-20 sm:py-28"><p className="eyebrow">Contact</p><h1 className="page-title">Let’s build something useful.</h1><p className="mt-5 max-w-xl leading-7 text-muted">Have a project, opportunity, or a good technical question? Reach out and I’ll get back to you.</p><ContactLinks /><p className="mt-12 text-sm text-muted">{profile.role} · {profile.experience} of experience</p></Container>;
}
