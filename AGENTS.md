# AGENTS

## Repo shape
- Single-package React + TypeScript + Vite repo.
- Two outputs from one codebase:
  - Showcase/docs app (`src/main.tsx`, `src/App.tsx`) -> `dist-showcase/`
  - Published library entry (`src/lib/index.ts`) -> `dist/`

## Source of truth for package output
- Public exports are defined in `src/lib/index.ts`.
- Published CSS is `./styles.css` -> `dist/auralith-ui.css`.
- `dist/` and `dist-showcase/` are generated artifacts; do not hand-edit.

## Current npm release
- Latest published package: `auralith-ui@1.9.0` (checked 2026-12-08; `package.json` is also `1.9.0`).
- Quick check: `npm view auralith-ui version`.

## SideRail breakpoint rule
- Desktop rail must be visible from `lg` and up.
- Mobile header/drawer must be active below `lg`.

## Commands
- `npm install`
- `npm run dev`
- `npm run lint`
- `npm run build` (showcase: `tsc -b && vite build` to `dist-showcase/`)
- `npm run build:lib` (library bundle + declaration emit)
- `npm run pack:check`

## GitHub Pages critical path rules
- Vite base is dynamic via `VITE_BASE_PATH` (`vite.config.ts`).
- Pages workflow sets this automatically (`.github/workflows/deploy-pages.yml`).
- Any app asset URL used by showcase must be base-aware:
  - TSX: `${import.meta.env.BASE_URL}file.ext`
  - `index.html`: `%BASE_URL%file.ext`
- Avoid root-absolute paths (`/file.ext`) in showcase UI.

## SiteBackground gotcha
- `SiteBackground` (`src/features/shared/site-background.tsx`) uses inline `style` for gradients/grid.
- Do not revert to Tailwind arbitrary utility strings for these dynamic patterns; production builds can drop/alter them.

## Type declaration scope gotcha
- `tsconfig.lib.json` currently includes `src/lib/**/*` plus `src/types/navigation.ts`.
- Exported types outside these globs will be missing from published declarations until include paths are updated.

## Lint reality (current)
- `npm run lint` currently fails with pre-existing errors/warnings only in `src/lib/components/*` (badge, checkbox-group, combobox, date-input, donut-chart, pie-chart, progress, radio-group, select, sheet, side-rail, slider, stepper, toggle-group). Showcase files are lint-clean.
- If your task is unrelated, avoid broad refactors just to clear pre-existing lint debt.

## Practical verification order
- Library changes: `npm run build:lib` -> `npm run pack:check`.
- Showcase changes: `VITE_BASE_PATH=/auralith-ui/ npm run build` (to mirror Pages behavior). On Windows Git Bash prefix `MSYS_NO_PATHCONV=1`, otherwise the base becomes `C:/Program Files/Git/auralith-ui/`.
- Library CSS gotcha: `src/lib/styles.css` uses `@import 'tailwindcss'` with automatic source detection, so `dist/auralith-ui.css` also picks up utility classes used by the showcase (and by `dist-showcase/`). Docs-only changes can therefore change the published CSS slightly; JS and types are unaffected.

## Brand mark (showcase only)
- Logo = `src/features/shared/auralith-mark.tsx` (inline SVG, theme colors via `--mark-start/mid/end` in `src/index.css`) + `auralith-mark-data.ts` (paths, colors, data URL for `SideRail brandIconSrc`).
- Static files: `public/auralith-mark.svg` (64x64 grid, used by README), `public/favicon.svg` (tight viewBox, heavier stroke for 16px), `favicon-32.png`, `icon-512.png`, `apple-touch-icon.png`, `og-image.png`. Bump `?v=` in `index.html` when they change.
- Not part of the library: never move it into `src/lib`.

## Showcase motion
- Motion lives in `src/index.css` (showcase only) + `src/features/shared/use-site-motion.ts` (called once in `App.tsx`; IntersectionObserver + MutationObserver so content mounted by route changes is re-observed, plus a scroll fallback for fast jumps) + `rise-words.tsx` for headings.
- Route changes remount the content area (`key={routeKey}`, `.route-enter`); per-route `document.title`/description are set in `App.tsx`.
- Hidden "before reveal" states only apply under `html.motion-ready` (set by JS) and `prefers-reduced-motion: no-preference`; reduced motion or JS failure keeps everything visible.

## Documentation sync rule
- Every change in `src/lib/components/*` or `src/lib/index.ts` must be reflected in docs/showcase before task completion.
- Update `README.md` whenever public API, links, install/publish instructions, or usage guidance changes.
- Update showcase docs (`src/data/component-docs.tsx`) whenever a component is added, removed, or behavior/UI contract changes.
- Do not publish a new npm version without docs updated and verified.

## Documentation policy (Context7 first)
- For library/framework documentation, query Context7 first.
- If Context7 is missing or outdated for the topic, then use official web docs.
- After relying on non-Context7 docs, note a Context7 coverage gap for future update.
