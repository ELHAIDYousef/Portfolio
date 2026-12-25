# Yousef ELHAID — Hyperdoc & Portfolio

A single-page website that links every part of my job application in one place: the job offer and how I match it, resumes (ATS and human), cover letter, videos, LinkedIn, about, experience, projects, skills, certifications and contact. Built for my ENSET English class, targeting the **Ostorlab Software Engineering Intern** position. All content is in English.

## Stack

- Next.js 16 (App Router), React 19, TypeScript
- Tailwind CSS 4, shadcn/ui, framer-motion, lucide-react
- Deployed on Vercel

## Run it

```bash
npm install
npm run dev      # http://localhost:3001
npm run build    # production build
npm run lint
npm test         # unit tests for src/lib (Node's built-in test runner)
```

## Edit the content

All text lives in **`src/data/content.ts`**: profile, job offer, experience, projects, skills, certifications, contact and the video sources (`videos.hyperdocTour`, `videos.videoResume`, `videos.pitch`: provider + id). An empty video id shows a "Video coming soon" placeholder.

Put the PDFs in `public/docs/` with these exact names:

- `Yousef_ELHAID_Resume.pdf` (human resume)
- `Yousef_ELHAID_Resume_ATS.pdf`
- `Yousef_ELHAID_Cover_Letter.pdf`

## Security notes

- Security headers in `next.config.ts` (nosniff, referrer policy, frame deny, permissions policy).
- External links use `target="_blank" rel="noopener noreferrer"`.
- Video embeds (YouTube no-cookie or Google Drive preview) only load when the id passes a strict format check.
- The contact form builds its `mailto:` link with `encodeURIComponent` on every value.
- No tracking scripts, no secrets, no `dangerouslySetInnerHTML`.
