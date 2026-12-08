# Dify AI Doc

Fumadocs/Next.js docs site for Dify AI documentation (Indonesian).

## Commands

- `npm run dev` — dev server on http://localhost:3000
- `npm run build` — production build
- `npm run start` — serve built app
- `npm run types:check` — `next typegen && tsc --noEmit` (only verification available; no lint/test scripts)

## Structure

- Content lives in `content/docs/` (`.mdx` + `meta.json` per folder). Edit docs here, not in `src`.
- `src/lib/source.ts` defines the Fumadocs collection (`content/docs`) and `loader()`.
- `src/app/(home)` landing page, `src/app/docs` docs layout, `src/app/api/search` search route.
- Path alias `@/*` → `src/*`.

## Notes

- Fumadocs APIs may differ from training data; check https://fumadocs.dev/docs when unsure.
- `fumadocs-ui` is aliased to `@fumadocs/base-ui` (see package.json).
- No tests/lint configured; rely on `types:check` + `build` for verification.
