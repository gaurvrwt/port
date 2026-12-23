import { Container } from "@/components/ui/container";
import { getProfile } from "@/lib/data";

export async function Footer() {
  const profile = await getProfile();
  return <footer className="mt-auto border-t border-line"><Container className="flex flex-col gap-3 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between"><span>© {new Date().getFullYear()} {profile.name}</span><a className="hover:text-ink" href={`mailto:${profile.email}`}>{profile.email}</a></Container></footer>;
}
