import type { MetadataRoute } from "next";
import { getProjects } from "@/lib/data";
import { siteUrl } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getProjects();
  const pages: MetadataRoute.Sitemap = ["", "/about", "/projects", "/contact"].map((path) => ({ url: `${siteUrl}${path}`, changeFrequency: "monthly", priority: path === "" ? 1 : 0.7 }));
  return [...pages, ...projects.map(({ slug }) => ({ url: `${siteUrl}/projects/${slug}`, changeFrequency: "monthly" as const, priority: 0.6 }))];
}
