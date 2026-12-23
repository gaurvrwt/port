export type SocialLink = { label: string; href: string };
export type Project = {
  slug: string;
  name: string;
  summary: string;
  description: string;
  technologies: string[];
  featured: boolean;
};
export type Experience = {
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
};
export type WorkHighlight = {
  title: string;
  description: string;
  technologies: string[];
};
