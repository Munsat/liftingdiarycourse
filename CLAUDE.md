# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev      # start dev server (Turbopack, localhost:3000)
npm run build    # production build (Turbopack)
npm run start    # start production server
npm run lint     # run ESLint directly (eslint CLI, not next lint)
```

No test runner is configured.

`next build` does **not** run linting. Run `npm run lint` separately.

## Architecture

**Stack**: Next.js 16.2.4 · React 19.2.4 · TypeScript 5 · Tailwind CSS v4

**Router**: App Router only (`src/app/`). No Pages Router.

**Path alias**: `@/*` → `src/*`

**Fonts**: Geist and Geist Mono loaded via `next/font/google` in `src/app/layout.tsx`, exposed as CSS variables `--font-geist-sans` / `--font-geist-mono`.

## Next.js 16 breaking changes to know

- **Turbopack is the default** for both `next dev` and `next build`. Custom `webpack` config in `next.config.ts` will break the build — migrate to Turbopack or pass `--webpack` flag explicitly.
- **`next lint` is removed** — the lint script calls `eslint` directly (already correct in `package.json`).
- **`next build` no longer lints** — linting must be run separately.
- **`experimental.dynamicIO` is renamed** to `cacheComponents` (top-level config option).
- **`serverRuntimeConfig` / `publicRuntimeConfig` removed** — use `process.env` directly in Server Components; prefix with `NEXT_PUBLIC_` for client-accessible values.
- **AMP removed** — `next/amp` and `useAmp` no longer exist.
- **Instant navigation**: for fast client-side navigations, `<Suspense>` alone is not sufficient. You must also export `unstable_instant` from the route. Read `node_modules/next/dist/docs/01-app/02-guides/instant-navigation.md` before working on navigation performance.
- **Node.js 20.9+** required; Node 18 is no longer supported.

Before writing any feature code, consult the relevant guide in `node_modules/next/dist/docs/`.
