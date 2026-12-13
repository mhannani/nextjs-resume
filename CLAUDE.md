# Resume — static Next.js site

## Quick reference

- **Dev:** `npm run dev` → http://localhost:3000/en
- **Build:** `npm run build` → static files in `out/`
- **PDF:** `npm run pdf` → `public/Mohamed_HANNANI_CV_{en,de}.pdf`, rendered locally with Chrome
- **Lint:** `npm run lint`
- **Hosting:** Vercel project `resume`, git-connected to `main`; domain resume.mhannani.me

## Rules

- The site is a static export. No API routes, no `headers()`/`cookies()`, no server code: anything that needs a request breaks `output: 'export'`.
- Resume content lives only in `src/data/resume.{locale}.ts`; components receive it as props.
- PDFs are generated locally and committed. Never add PDF generation to the build or to Vercel.
- Print layout lives in `globals.css` under `@media print`; the toolbar carries `no-print`.
- Server Components by default; `'use client'` only when needed.
