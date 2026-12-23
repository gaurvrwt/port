# Gaurav Singh Rawat — Portfolio

A small, statically generated portfolio built with Next.js App Router, strict TypeScript, and Tailwind CSS. Pages are Server Components by default. The site has no database or contact backend.

## Run locally

Use Node.js 22.13 or newer. From this directory:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). To check the production build locally:

```bash
npm run lint
npm run build
npm start
```

## Edit your content

- Update your name, bio, core technology groups, education, experience summary, email, resume, and social links in `src/content/profile.ts`.
- Update your role history and highlights in `src/content/experience.ts`. The About page renders it as a developer journey timeline.
- Pages access content through the async functions in `src/lib/data.ts`. Keep page components independent from the content files so the source can later be replaced.
- Update the canonical domain in `src/lib/seo.ts` before deployment. It is currently set to `https://example.com` as a placeholder.
- Edit page titles and descriptions in each route’s `metadata` export. Global Open Graph and Twitter metadata live in `src/app/layout.tsx`; the social preview art is `public/images/og-image.svg`.

## Add a project

Add a `Project` object to the array in `src/content/projects.ts`:

```ts
{
  slug: "descriptive-url-name",
  name: "Project name",
  summary: "One sentence about the project.",
  description: "A short description of the problem and your contribution.",
  technologies: ["Next.js", "TypeScript"],
  featured: true,
}
```

The project listing, featured section, detail route, static route params, and sitemap read from this list automatically. Only add work you are ready to make public.

## Deploy to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in Vercel and keep the detected Next.js defaults.
3. Set the production domain in `src/lib/seo.ts`, then redeploy so canonical URLs and the sitemap use it.

No environment variables or backend services are required.
