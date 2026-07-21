# Lihi Arnon Jacob — Couples Therapy Website

A modern, Hebrew (RTL) marketing website for Lihi Arnon Jacob, a couples therapist
working with the "differentiation" method. Built with Next.js and Tailwind CSS.

## Tech stack

- **Next.js 16** (App Router)
- **React 19**
- **Tailwind CSS v4**
- **lucide-react** for icons
- Hebrew web fonts (Rubik + Assistant) via `next/font`

## Getting started

Install dependencies and start the dev server:

```bash
pnpm install
pnpm dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Available scripts

| Script        | Description                       |
| ------------- | --------------------------------- |
| `pnpm dev`    | Start the local development server |
| `pnpm build`  | Create a production build          |
| `pnpm start`  | Run the production build           |
| `pnpm lint`   | Run ESLint                         |

## Project structure

- `app/` — routes, root layout, and global styles
  - `layout.tsx` — fonts, metadata, and RTL (`dir="rtl"`, `lang="he"`) setup
  - `globals.css` — design tokens (blush / plum / teal / coral / lavender palette) and utilities
  - `page.tsx` — home page that composes the section components
- `components/` — section components (hero, about, services, courses, testimonials, contact, etc.)
  and shared UI (section heading, decorations, reveal, logo)
- `public/images/` — brand assets (logo, portrait, hero image)

## Configuration notes

- **No environment variables or external integrations** are required — the site is fully self-contained.
- The contact form currently shows a confirmation message on submit; wire it to email or a
  database if live submissions are needed.
- Social links (podcast, TikTok, YouTube) are placeholders and can be updated in the relevant
  section components.
