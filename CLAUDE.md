# harshathkasim.com

Personal site for Harshath Kasim — projects, writing, a CV, a photo gallery and
four small browser games. Bilingual English/Arabic with RTL, deployed on Vercel,
auto-deploying on push to `main`.

> **The README is out of date.** It describes a static `index.html` with no
> build step. That hasn't been true for a long time — this is a full Next.js
> App Router site. Trust this file and the code, not the README (and fix the
> README when you get a chance).

## Stack

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind v4 ·
`gray-matter` + `next-mdx-remote` for MDX content.

No test suite, no CI workflow, no linter config beyond `next lint`. Verification
here means `npm run build` plus actually loading the pages.

## Commands

```bash
npm run dev      # port 3000 by default; .claude/launch.json uses 3100
npm run build
npm run start
npm run lint
```

The dev-server entry in [`.claude/launch.json`](.claude/launch.json) runs this on
**port 3100** so it can sit alongside Ordiveo on 3000. It used to point at a shared
`D:\dev\.claude\launch.json`, which was a path on a different machine and did not
survive the move; each repo carries its own config now, as Ordiveo and Raqibo do.

## Structure

```
app/[locale]/          every page; locale is "en" | "ar"
  about/ cv/ services/ mahalli-pro/ photos/
  projects/[slug]/ writing/[slug]/ games/[slug]/
app/feed.xml/route.ts  RSS
app/sitemap.ts, robots.ts
components/            Nav, Footer, MobileMenu, ThemeToggle, LangSwitch, …
components/games/      Snake, Memory, TicTacToe, Game2048 (client components)
content/projects/      <slug>.en.mdx + <slug>.ar.mdx
content/writing/       <slug>.en.mdx + <slug>.ar.mdx
content/cv.{en,ar}.json, photos.json, games.json
lib/                   projects.ts, writing.ts, photos.ts, games.ts, seo.ts
i18n/dictionaries/     en.json + ar.json — UI chrome copy only
```

`app/about`, `app/cv`, `app/games`, `app/photos`, `app/projects` and
`app/writing` at the app root are **empty leftover directories**. The real
routes are all under `app/[locale]/`. Don't add anything to the empty ones.

## Conventions

**Content is MDX on disk, one file per locale.** A project or article is a pair:
`content/projects/ordiveo.en.mdx` and `content/projects/ordiveo.ar.mdx`. The
loaders in `lib/` derive slugs from the filenames, so adding both files is all
it takes for a page to exist — there is no index to register it in.

Project frontmatter: `title`, `summary`, `url?`, `status` (`live` |
`development`), `role?`, `tags[]`, `order` (drives sort on the grid).
Writing frontmatter: `title`, `date` (ISO), `excerpt`, `tags[]`.

A missing Arabic file will throw at build time — `readFile` in `lib/projects.ts`
reads the locale path directly. Add both, always.

The loaders are `import "server-only"` and read from disk with `fs`, so they can
only be called from server components.

**UI chrome copy lives in `i18n/dictionaries/*.json`; page content lives in
MDX/JSON under `content/`.** Keep that split — the dictionaries are small and
should stay that way.

**Tools and prompts moved to ordiveo.com.** `next.config.mjs` holds permanent
redirects for `/:locale/tools/*` and `/:locale/prompts` pointing at that site.
Don't re-add tool routes here; new tools belong in the `ordiveo-site` repo.

**Security headers are strict** and defined in `next.config.mjs`: CSP locked to
`self` (no third-party scripts), HSTS with preload, `frame-ancestors 'none'`,
`browsing-topics=()`. The one external `form-action` allowance is Buttondown,
for the newsletter form in the footer. If you add anything third-party, the CSP
is the first thing that will stop it — widen it deliberately, not reflexively.

**Middleware** only redirects locale-less paths to a detected locale and skips
paths that already carry one. Arabic detection is a simple `accept-language`
check.
