import type { Project, WorkHighlight } from "@/types/content";

export const projects: Project[] = [];

export const workHighlights: WorkHighlight[] = [
  {
    title: "Factory dashboards for Maruti Suzuki, JSW & Bajaj",
    description:
      "Built Next.js, React, and Angular dashboards used by factory operators and client teams.",
    technologies: ["Next.js", "React", "Angular"],
  },
  {
    title: "Real-time manufacturing IoT",
    description:
      "Connected live machine data to operator dashboards with Socket.io and server-sent events, with updates in under a second.",
    technologies: ["Socket.io", "SSE", "Node.js"],
  },
  {
    title: "Manufacturing APIs and access control",
    description:
      "Developed Node.js and Express APIs, middleware, MongoDB schemas, and role-based access control used across client teams.",
    technologies: ["Node.js", "Express.js", "MongoDB"],
  },
  {
    title: "Communication Scaffold and CRM dashboards",
    description:
      "Built modular UI and template architecture with themeable modules for the platform and CRM dashboards.",
    technologies: ["React", "Angular", "PrimeNG"],
  },
];
