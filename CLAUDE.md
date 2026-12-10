# Portfolio

Single-app personal portfolio: TanStack Start (Vite), React 19 with React Compiler, strict TypeScript, Tailwind CSS 4 (configured in `app/styles/global.css`, no `tailwind.config.js`), shadcn/ui + Radix, pnpm. Not a monorepo and not Next.js.

## Working style

- Propose changes before making them; keep edits small and reviewable. I review all code.
- Don't run commands I didn't ask for. Never commit or push unless asked.
- Deliver exactly what was asked, no extras.
- If behavior or design is ambiguous, ask first and build only the clear part.
- "Hide" means comment the code out in place with a `shortcut:` note, never delete it.
- "Commit" includes my pending changes too, not only yours.

## Commands

- `pnpm dev` (port 3002), `pnpm build`, `pnpm start`
- `pnpm typecheck`, `pnpm lint` (zero warnings allowed)
- `pnpm smoke`: builds and checks every route's title and description in every locale
- There are no unit tests. Validate with the narrowest of the above for the change.

## Structure

- `app/routes/`: file-based routes (`createRootRoute`, `createFileRoute`). `routeTree.gen.ts` is generated, don't edit it.
- `app/components/`: shared UI, `ui/` holds the shadcn primitives
- `app/lib/`: content, i18n, metadata, utilities
- `app/messages/{en,ca,es}.json`: translations
- `app/assets/`: imported assets. `app/styles/global.css`: the only global stylesheet.
- `src/Assets` and `legacy/` are leftovers from the old CRA app: don't import from them or add to them.
- Import with the per-folder aliases `@components`, `@lib`, `@assets`, `@messages` and `@styles` (each maps to its folder in `app/`). There is no `@/` alias.

## Conventions

- Routing: page metadata goes in the route's `head()`. Declare search params with `validateSearch` (shared ones like `lang` in the root route) and read them with `Route.useSearch()`. Navigate with `router.navigate()`, never `window.location`.
- Data: loaders and server functions first. No TanStack Query, Zustand, axios, form or i18n library unless a task explicitly adds one.
- State: local `useState` first, lift or use context only when needed. Avoid `useEffect` except to sync with browser APIs, timers or subscriptions.
- React Compiler is on: no `useMemo`, `useCallback` or `React.memo` without a measured need.
- Components: `function` declarations, early returns, hooks imported directly from `react`, props destructured in the body when there are several. No `any`.
- UI: compose from `app/components/ui` before creating anything new, merge classes with `cn()`, Tailwind utilities over custom CSS, mobile-first, keep Radix accessibility behavior. The app is dark-only: check new shadcn components against the dark background.
- Fonts come from `@fontsource`; don't `@import` Google Fonts or use `!important` on `font-family`.
- i18n: locale lives in the `?lang=` query param. See the `i18n` skill before touching copy.
- Formatting follows `.prettierrc` (tabs, no semicolons, single quotes, 160 columns).
