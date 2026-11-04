# Abu Bakar Yasir — Portfolio

Personal portfolio for **Abu Bakar Yasir**, Full-Stack & AI Engineer. Navy, cream and coral, with a reeded-glass WebGL hero where answers about the work stream into a frosted panel. Phones and tablets get a swipe deck that shows content on demand.

## Stack
- **Next.js 15** (App Router) · **React 19** · **TypeScript**
- **Tailwind CSS v4** (CSS-first design tokens in `app/globals.css`)
- **WebGL** reeded-glass hero (`lib/reeds.ts`) with a CSS fallback · **Framer Motion** (case study gallery)
- **lucide-react** icons · font: Inter Tight

## Develop
```bash
npm install
npm run dev      # http://localhost:3000
```

## Build & run
```bash
npm run build
npm start
```

## Edit content
All copy is data-driven — you rarely touch JSX:
- `content/profile.ts` — name, headline, about, stats, contact, education, experience, skills
- `content/projects.ts` — flagship case studies + open-source grid
- `content/answers.ts` — the hero's questions, pre-written answers and sources

## Project images
Drop real screenshots under `public/projects/<slug>/` and reference them in
`content/projects.ts`: `card` is the image on the home page, `cover` and `images`
fill the case study gallery.

## Deploy
Push to GitHub and import into **Vercel** (zero-config for Next.js). Set the
production domain, then update `siteUrl` in `app/layout.tsx`, `app/sitemap.ts`,
and `app/robots.ts`.

## Notes
- `puppeteer-core` is a dev-only dependency used for local screenshot QA; safe to remove.
- The hero answers are pre-written. `lib/answers.ts` defines `AnswerSource`, an async
  iterable of tokens, so a real model can replace `prewrittenAnswers` with no UI change.
- Everything degrades on purpose: without WebGL the hero uses CSS layers, under reduced
  motion it holds a still frame and answers appear whole, and without JavaScript all
  content is open and readable.
