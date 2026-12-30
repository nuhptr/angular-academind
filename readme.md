# angular-academind

Monorepo pembelajaran *Angular - The Complete Guide* (Maximilian Schwarzmüller, Bagian 2–17) menggunakan **Angular 21**, **Tailwind CSS v4**, dan **Bun Workspaces** (satu `node_modules` di root agar setiap folder proyek tetap ramping dan mudah dipelajari).

## Peta Belajar (Bagian 2–17)

| Bagian | Folder | Topik Utama |
| - | - | - |
| 2 | `essentials/` | Standalone components, Signals, `ng-content`, `DatePipe`, `ngModel`, `TasksService`, `localStorage` |
| 3 | `modules/` | Migrasi Easy Task ke `NgModule`, `SharedModule`, dan `TasksModule` |
| 4 | `investment-calculator/` | Latihan mandiri: Investment Calculator dengan Signals, Service, dan `CurrencyPipe` |
| 5 | `lesson/debugging/` | Panduan debugging Angular (Error messages, Breakpoints, Angular DevTools) |
| 6 | `components-deep-dive/` | Multi-slot `ng-content`, attribute selector, host bindings, `viewChild`, `contentChild`, `DestroyRef`, `effect()`, `model()` |
| 7 | `directives/` | Custom attribute directive (`SafeLinkDirective`), structural directive (`AuthDirective`), dan `hostDirectives` |
| 8 | `pipes/` | Custom parameterized `TemperaturePipe` & `SortPipe`, chaining, pure vs impure pipes |
| 9 | `services-di/` | Injector hierarchy (root vs element injector), service-into-service DI, `InjectionToken` |
| 10 | `change-detection/` | `OnPush`, Signals vs RxJS `BehaviorSubject` + `AsyncPipe`, dan Zoneless Angular |
| 11 | `rxjs-observables/` | `Observable`, operators, `toSignal`, `toObservable`, custom `Observable`, dan `DestroyRef` |
| 12 | `http-requests/` | `HttpClient` GET/PUT/DELETE, functional interceptors, optimistic updates, error rollback |
| 13 | `forms/` | Template-Driven (`ngModel`) & Reactive Forms (`FormGroup`, `FormArray`, sync/async/cross-field validators) |
| 14 | `routing/` | Multi-page SPA, `withComponentInputBinding()`, nested routes, query params, resolvers, titles, `CanDeactivate` |
| 15 | `deferrable-views/` | Route lazy loading (`loadComponent`, `loadChildren`) dan `@defer` (`viewport`, `interaction`, `prefetch`) |
| 16 | `lesson/deployment/` | Panduan deployment CSR, SSR (hydration), dan SSG |
| 17 | `lesson/roundup/` | Rangkuman Modern Angular 21 dan peta langkah lanjutan |

Setiap folder dilengkapi `docs/flow.md` (dengan diagram `.png`) dan `docs/learn.md` (urutan baca kode per topik).

## Prasyarat & Perintah

- **Bun** (`bun install` cukup sekali di root repo)

```bash
# Install semua dependensi sekali di root
bun install

# Jalankan salah satu project (contoh: essentials)
cd essentials && bun run start

# Type-check tanpa membuat folder dist/
cd essentials && bun run typecheck
```
