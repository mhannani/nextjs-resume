# Resume — Mohamed HANNANI

My resume as a static Next.js site, in English and German.

**Live:** [resume.mhannani.me](https://resume.mhannani.me)

## How it works

- The resume content lives in `src/data/resume.{en,de}.ts`. Components only render it.
- `next build` writes a static site to `out/` (`output: 'export'`). Vercel serves those files; nothing runs on a server.
- The PDFs in `public/` are made on my machine by `npm run pdf` and committed. The hosted site only serves them.

## Commands

```bash
npm install
npm run dev     # http://localhost:3000/en
npm run build   # static site in out/
npm run pdf     # build, then print /en and /de to public/*.pdf with local Chrome
```

`npm run pdf` needs Google Chrome or Chromium and Python 3 (for a throwaway local server). Set `CHROME=/path/to/chrome` if it isn't on `PATH`.

## Updating the resume

1. Edit `src/data/resume.en.ts` and `src/data/resume.de.ts`.
2. Run `npm run pdf`.
3. Commit the data and both PDFs, then push. Vercel deploys `main`.

## Structure

```
src/
├── app/[locale]/page.tsx   # the resume page, prerendered for en and de
├── app/layout.tsx          # fonts, metadata, theme provider
├── app/globals.css         # screen and print styles
├── components/sections/    # header, contacts, experience, projects, …
├── components/ui/          # toolbar: language switch + PDF download
├── data/                   # resume content per locale
├── lib/i18n/               # locales and section titles
└── types/resume.ts
scripts/export-pdf.sh       # local PDF export
vercel.json                 # / redirects to /en
```

## License

MIT, see [LICENSE](LICENSE).
