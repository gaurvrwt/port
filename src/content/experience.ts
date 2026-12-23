import type { Experience } from "@/types/content";

export const experience: Experience[] = [
  {
    role: "Software Engineer (Full Stack)",
    company: "ThirdEye AI (A JBM Group Company)",
    location: "Gurugram",
    period: "Aug 2023 – Present",
    highlights: [
      "Build Next.js, React, and Angular applications for Maruti Suzuki, JSW, and Bajaj, used by factory operators and client teams.",
      "Added live machine data to IoT dashboards with Socket.io and server-sent events, helping operators see updates in under a second.",
      "Developed Node.js and Express APIs, middleware, MongoDB schemas, and role-based access control used by several client teams.",
      "Reduced initial page load time by 35% after identifying render-blocking resources with Chrome DevTools and Lighthouse.",
      "Mentor 3+ junior developers through code reviews, helping them ramp up while keeping quality consistent.",
      "Moved shared configuration for 5+ internal apps into a monorepo to make builds consistent across teams.",
    ],
  },
  {
    role: "Associate Consultant, Frontend Engineer",
    company: "Oodles Technologies",
    location: "Gurugram",
    period: "Apr 2022 – Aug 2023",
    highlights: [
      "Shipped React, Angular, and ES6+ features for global clients in Agile sprints.",
      "Built modular UI and template architecture for the Communication Scaffold platform and CRM dashboards, using PrimeNG, jQuery, and nested SCSS.",
      "Reduced shared component state issues by moving asynchronous state to Redux Toolkit and RxJS.",
      "Improved Core Web Vitals on key CRM pages by fixing slow network calls and layout shifts highlighted by Lighthouse.",
      "Connected frontends to Node.js REST APIs with JWT validation and increased functional test coverage with Jest and React Testing Library.",
    ],
  },
];
