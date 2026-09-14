# Copilot instructions for `levely-web`

## Build, test, and lint

- `npm run dev` — start the Vite dev server.
- `npm run build` — type-check with `tsc -b` and build with Vite.
- `npm run typecheck` — run TypeScript only.
- `npm run lint` — run ESLint across the repo.
- `npm run format` — format all `ts` / `tsx` files with Prettier.
- `npm run preview` — preview the production build locally.

Single-file / targeted checks:

- Type-check a single file through the project config by running `npx tsc --noEmit --pretty false` after editing the relevant file(s); the repo does not define a separate per-file test runner.
- For focused verification, use the app route or component touched and run `npm run dev`.

## High-level architecture

- This is a React 19 + TypeScript + Vite single-page app with route-based page composition.
- `src/main.tsx` boots the app inside `BrowserRouter`, `HelmetProvider`, and the shared `ThemeProvider`.
- `src/App.tsx` defines the route tree. All public pages currently render inside `PublicLayout`, which provides the shared navbar, footer, and cookie banner.
- Page components assemble sections from `src/components/*`; the home page is mostly a sequence of marketing sections rather than a deeply nested feature app.
- SEO metadata is handled centrally by `src/components/seo.tsx` using `react-helmet-async`.
- Theme state is managed in `src/components/theme-provider.tsx` and applied via a `dark` / `light` class on `document.documentElement`.
- Shared UI primitives live in `src/components/ui/` and are built on `@base-ui/react` plus `class-variance-authority`.

## Key conventions

- Use the `@/` alias for internal imports.
- Prefer functional, section-based page composition over large page-local templates.
- Keep route layout concerns in `src/components/layout/public-layout.tsx`; pages should focus on content only.
- Use `Seo` on route pages that need metadata; the canonical site URL is hardcoded in that component.
- The codebase mixes English and Spanish identifiers/text, but visible UI copy is predominantly Spanish.
- Tailwind utility classes are the primary styling mechanism; variant-heavy controls should follow the `button.tsx` pattern with `cva`.
- The theme toggle intentionally manipulates the root HTML class and disables transitions during changes for a smoother switch.
- Static assets are served from `public/` and referenced by absolute path (for example `/logo_light.png`).
