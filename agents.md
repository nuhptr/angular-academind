# angular-academind

Bun workspace monorepo for *Angular - The Complete Guide* (Sections 2–17) using Angular 21, Tailwind CSS v4, and a single shared root `node_modules`.

## Structure

- **Angular Apps (13 workspaces)**: `essentials/`, `modules/`, `investment-calculator/`, `components-deep-dive/`, `directives/`, `pipes/`, `services-di/`, `change-detection/`, `rxjs-observables/`, `http-requests/`, `forms/`, `routing/`, `deferrable-views/`.
- **Visual Notes & Non-App Guides**: `lesson/essentials/`, `lesson/debugging/`, `lesson/deployment/`, `lesson/roundup/`.
- Every app contains `docs/flow.md`, `docs/flow.png` (or section PNGs), and `docs/learn.md`.

## Conventions

- **Package manager**: Always use `bun` at the repo root (`bun install`).
- **No `dist/` artifacts**: Never leave `dist/` behind in this Udemy learning repo. Verify with `bun run typecheck` (`tsc --noEmit -p tsconfig.app.json`), or auto-delete `dist/` immediately if running a build (`bun run build && rm -rf dist`).
- **Architecture & SOLID**: Separate `src/models/`, `src/data/`, `src/services/`, `src/components/` (plus `directives/`, `pipes/`, `interceptors/`, `validators/`, `routing/` when applicable) with barrel `index.ts` files and `@/*` path aliases.
- **Code style**: Full descriptive variable names (no abbreviations), `/** */` JSDoc on exported symbols and methods, files under 100 lines, and canonical Tailwind CSS v4 classes.
