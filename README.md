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

Set `NEXT_PUBLIC_SITE_URL` to the public deployment URL before building if the site is hosted anywhere other than the repository's GitHub Pages URL. This value drives canonical metadata, the sitemap, `robots.txt`, structured data, and the static export base path.

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.example
```

## Resume and email

The supplied résumé is available as a DOCX download from `public/resume/Jishnu.V.Resume.docx`. Its public URL is configured from `NEXT_PUBLIC_SITE_URL` so it works with the static deployment path. To replace it with a PDF, add the approved PDF under `public/resume/` and update `resumeHref` in `lib/portfolio.ts`.

Add a public contact email to the `contact` object in `lib/portfolio.ts` to enable the accessible copy-to-clipboard control.
