# Samuel Cobas Portfolio

My personal portfolio: who I am, what I work on and a few projects. It is also where I try out the stack I want to learn next, which right now is TanStack Start.

**Live site:** https://samuel-cobas-portfolio.vercel.app

![The home page of the portfolio](Images/metaimg.png)

## What is in it

- **Three pages**: home, about (current role, stack and how I work with AI) and projects.
- **Three languages**: English, Spanish and Catalan, chosen with `?lang=`. The copy lives in typed JSON catalogs with no i18n library; a missing translation fails the type check.
- **Light and dark themes**, remembered in a cookie and rendered on the server, so there is no flash on load. The favicon follows the theme.
- **Server-rendered** on every route, with per-page titles, descriptions and canonical URLs.
- **CV download** from the header. The PDF is a GitHub release asset, so I can replace it without deploying the site.
- **Accessible by default**: keyboard navigation, visible focus, translated labels and animations that respect "reduce motion".

## Stack

- [TanStack Start](https://tanstack.com/start) on Vite 8, deployed to Vercel through Nitro
- React 19 with the React Compiler
- TypeScript in strict mode
- Tailwind CSS 4
- shadcn/ui and Radix primitives
- pnpm

## Running it

You need Node 26 and pnpm.

```sh
pnpm install
pnpm dev        # http://localhost:3002
```

| Script | What it does |
| --- | --- |
| `pnpm dev` | Starts the dev server on port 3002 |
| `pnpm build` | Creates the production build in `.output/` |
| `pnpm start` | Serves the built app |
| `pnpm typecheck` | Runs the TypeScript checker |
| `pnpm lint` | Runs ESLint with zero warnings allowed |
| `pnpm smoke` | Builds, starts the server and checks the status, title and description of every route in every language |

There are no unit tests. The smoke test is the safety net for routing, metadata and translations.

## Project structure

```
app/
  routes/       file-based routes (routeTree.gen.ts is generated)
  components/   shared UI; ui/ holds the shadcn primitives
  lib/          content, i18n, metadata and utilities
  messages/     en.json, ca.json and es.json
  assets/       imported images
  styles/       global.css, the only stylesheet (Tailwind is configured here)
cv/             the CV as a printable HTML page
public/         icons, manifest and robots.txt
scripts/        the smoke test
```

Imports use one alias per folder: `@components`, `@lib`, `@assets`, `@messages` and `@styles`.

## Working with AI

I build this site with AI assistance, under rules I wrote down and that live in the repository:

- [`CLAUDE.md`](CLAUDE.md) holds the project conventions: the assistant proposes a change before making it, edits stay small, and I review every line.
- [`.claude/skills/`](.claude/skills) holds the procedures I used to repeat by hand:

| Skill | What it covers |
| --- | --- |
| `i18n` | Keeping the three language catalogs in sync |
| `visual-check` | Checking a visual change across both themes, four widths and three languages |
| `new-route` | Every file a new page has to touch |
| `a11y-review` | The accessibility rules a component must meet |
| `autocommit` | Safe, non-interactive commits |

## Updating the CV

1. Edit [`cv/cv.html`](cv/cv.html).
2. Print it to PDF from the browser (A4, no margins) as `cv.pdf`.
3. Replace `cv.pdf` in the [`cv` release](https://github.com/vlicus/Portfolio/releases/tag/cv).

The download button on the site points at that release asset, so no deploy is needed.

## Credit

The first version of this portfolio was based on [Soumyajit4419/Portfolio](https://github.com/Soumyajit4419/Portfolio). It has since been rebuilt on a different stack.
