# angular-academind

Repository for following *Angular - The Complete Guide* (Academind / Maximilian Schwarzmüller) using modern Angular 21 (standalone components, Signals, zoneless change detection), Tailwind CSS v4, and Bun.

## Structure

- `angular-essentials/` — Section 2 (*Angular Essentials - Components, Templates, Services & More*): Easy Task app with signal inputs/outputs, content projection (`app-card`), `DatePipe`, signal-backed two-way binding (`ngModel`), `TasksService` with `inject()` DI, and `localStorage` persistence behind `TASK_STORAGE_TOKEN`.
- `lesson-from-01-angular-essentials/` — Visual study notes and diagrams from Section 2.

## Conventions

- **Package manager**: Use `bun` (`bun install`, `bun run build`, `bun run start`, `bun run test`).
- **Architecture & SOLID**: Keep pure domain interfaces and DI port tokens in `src/models/`, concrete seed datasets and storage adapters in `src/data/`, reactive application state in `src/services/`, and standalone UI components in `src/components/`.
- **Code style**: Descriptive variable names (no abbreviations), JSDoc (`/** */`) on exported symbols and methods, files under 100 lines, and canonical Tailwind CSS v4 classes.

## Commands

> Note: Do not run `bun run build` in this Udemy course repo so `dist/` is not generated. Use `bunx tsc --noEmit` for type-checking without build output.

```bash
cd angular-essentials
bun install
bunx tsc --noEmit
bun run start
bun run test -- --watch=false --browsers=ChromeHeadless
```
