# harshathkasim.com

Personal site for Harshath Kasim: projects, writing, a CV, a photo gallery and
four small browser games. Bilingual English/Arabic with full RTL, and deployed
on Vercel, which auto-deploys every push to `main`.

Built with Next.js 15 (App Router), React 19, TypeScript and Tailwind v4.
Page content is MDX and JSON under `content/`; UI copy lives in
`i18n/dictionaries/`. Every route sits under `app/[locale]/`.

## Local development

```bash
npm install
npm run dev -- -p 3100   # http://localhost:3100/en and /ar
npm run build            # the only check there is; there is no test suite
```

Port 3100 keeps this site out of the way of Ordiveo on 3000.

See [CLAUDE.md](CLAUDE.md) for the structure, conventions and security-header
notes that matter when changing anything.
