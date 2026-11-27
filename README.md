# Jishnu Vallabhaneni Portfolio

A static, accessible portfolio for a Senior Full Stack / Backend Software Engineer focused on Java, Spring Boot, distributed systems, cloud infrastructure, and AI-enabled applications.

## Stack

- Next.js App Router and React
- TypeScript
- CSS Modules and CSS custom properties
- Static route generation with no backend, database, or external runtime service
- Static export to `out/`, ready for static hosting

## Routes

- `/` — Engineering focus, experience, representative systems, and contact links
- `/about` — Background, education, certifications, technical toolkit, and profile image
- `/sitemap.xml` and `/robots.txt` — Search-engine discovery metadata

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in a browser.

## Scripts

- `npm run dev` — Start the development server
- `npm run lint` — Run ESLint
- `npm run build` — Produce the production build
- `npm run start` — Serve the production build

## Deployment configuration

The static export is configured to serve from the domain root, including on Vercel. Vercel's `VERCEL_PROJECT_PRODUCTION_URL` (or `VERCEL_URL` for preview builds) is used for canonical metadata, the sitemap, `robots.txt`, and structured data. Set `NEXT_PUBLIC_SITE_URL` to override that URL when needed.

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.example
```

## Resume and email

The supplied résumé is available as a DOCX download from `public/resume/Jishnu.V.Resume.docx` at `/resume/Jishnu.V.Resume.docx`. To replace it with a PDF, add the approved PDF under `public/resume/` and update `resumeHref` in `lib/portfolio.ts`.

Add a public contact email to the `contact` object in `lib/portfolio.ts` to enable the accessible copy-to-clipboard control.

## Video introduction

The home page includes an accessible introduction panel with a click-to-play mascot video and transcript. The finalized video, including its original synchronized audio, is stored at `public/videos/jishnu-introduction.mp4`. Playback is never started automatically.

English captions are in `public/videos/jishnu-introduction.en.vtt`. Add a poster as `public/images/jishnu-avatar-poster.webp` if one is available; the player works without one.

The static export includes the video and captions at `/videos/jishnu-introduction.mp4` and `/videos/jishnu-introduction.en.vtt`. Commit the assets and deploy to Vercel as usual.
