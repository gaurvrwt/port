import { ArrowUpRight, FileText, Link2, Mail } from "lucide-react";
import { getProfile } from "@/lib/data";

const icons = { LinkedIn: Link2, GitHub: Link2 };

export async function ContactLinks() {
  const profile = await getProfile();
  return <div className="mt-8 flex flex-col"><a href={`mailto:${profile.email}`} className="contact-link"><Mail size={18} />{profile.email}<ArrowUpRight className="ml-auto" size={16} /></a>{profile.links.map((link) => { const Icon = icons[link.label as keyof typeof icons]; return <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className="contact-link"><Icon size={18} />{link.label}<ArrowUpRight className="ml-auto" size={16} /></a>; })}<a href={profile.resume} target="_blank" rel="noreferrer" className="contact-link"><FileText size={18} />Resume<ArrowUpRight className="ml-auto" size={16} /></a></div>;
}

