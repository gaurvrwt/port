import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { experience } from "@/content/experience";

export async function getProfile() {
  return profile;
}

export async function getExperience() {
  return experience;
}

export async function getProjects() {
  return projects;
}

export async function getFeaturedProjects() {
  return projects.filter((project) => project.featured);
}

export async function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}
