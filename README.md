# ADSchool

ADSchool is built with the Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui, and MDX.

## Architecture

- **Next.js App Router:** Routes live in `app/`. The root route renders the ADSchool home page; learning lessons use the subject and lesson segments (for example, `/python/introduction`).
- **TypeScript:** Application code and shared components use `.ts` and `.tsx`.
- **Tailwind CSS:** Tailwind CSS v4 is imported from `app/globals.css`.
- **shadcn/ui:** Reusable UI components live in `components/ui/`; `components.json` configures the shadcn CLI.
- **Tutorial components:** Shared layout and lesson components live in `components/layout/` and `components/tutorial/`. Each subject's metadata and navigation live in its own module under `data/tutorials/subjects/`; `data/tutorials/navigation.ts` preserves the shared subject lookup. Sidebar menus support recursively nested items.
- **MDX:** `next.config.ts` enables MDX and `mdx-components.tsx` provides shared MDX elements. Python lesson content lives in `content/tutorials/python/`.

## Adding a subject introduction

1. Add its slug to `SubjectSlug` in `types/navigation.ts`.
2. Create a subject module under `data/tutorials/subjects/` containing its metadata and sidebar navigation, then add it to the registry in `data/tutorials/subjects/index.ts`.
3. Add a content component under `components/tutorial/` and register it in `SubjectIntroductionContent.tsx` when the subject has published material.
4. The technology navigation is generated from the subject registry. Keep lesson-specific metadata with the lesson content rather than in shared layout components.

## Development

Install dependencies and run the development server:

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

Run linting and a production build:

```bash
pnpm lint
pnpm build
```

## CI/CD and Vercel

GitHub Actions runs linting and a production build for pull requests and non-production pushes. Pushes to `main` run `vercel build --prod` in GitHub Actions and deploy its prebuilt `.vercel/output` directory to Vercel.

Add these repository secrets in GitHub Actions settings:

- `VERCEL_TOKEN`: a Vercel access token.
- `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID`: the values for the linked project from `.vercel/project.json`.

The app remains a hybrid Next.js application: the App Router automatically statically renders eligible routes, dynamic routes can be server-rendered, and client components support browser-side interactions. This is the App Router's equivalent of automatic static optimization; the deployment does not use static export, so server-rendered features remain available.
