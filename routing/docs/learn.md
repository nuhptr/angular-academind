# Panduan Belajar — Section 14: Routing & Multi-Page SPA

| Topik | File untuk Dibaca | Fokus Utama |
| :--- | :--- | :--- |
| Konfigurasi Router & Input Binding | `src/app/app.config.ts` | `provideRouter`, `withComponentInputBinding()`, dan `paramsInheritanceStrategy: 'always'`. |
| Definisi Rute, Nested Routes & 404 | `src/routing/app.routes.ts` | Rute dinamis `:userId`, `children`, `redirectTo`, dan fallback wildcard `**`. |
| Navigasi Deklaratif & Active Link | `src/components/users/users.html`, `src/components/header/header.html` | Penggunaan `routerLink` dan styling otomatis via `routerLinkActive`. |
| Nested RouterOutlet & Resolved Input | `src/components/user-tasks/user-tasks.ts`, `src/components/user-tasks/user-tasks.html` | Menampung child route di nested outlet sambil menerima `userId` & `userName` sebagai signal `input.required()`. |
| Route Resolvers & Dynamic Title | `src/routing/user-resolvers.ts` | `ResolveFn` dengan `inject(TasksService)` untuk preload nama user, judul tab browser, dan daftar task. |
| Query Parameters & Re-run Resolvers | `src/components/tasks/tasks.ts`, `src/components/tasks/tasks.html` | Membaca `?order=asc\|desc` via `input()`, toggle `[queryParams]`, dan `runGuardsAndResolvers: 'paramsOrQueryParamsChange'`. |
| Route Guard `CanDeactivate` | `src/routing/can-leave-edit-page.ts`, `src/components/new-task/new-task.ts` | Mencegah kehilangan input form yang belum disimpan serta bypass via flag `submitted` + `replaceUrl: true`. |
| State Task Berbasis Signal | `src/services/tasks.ts`, `src/models/task.ts` | Pemisahan model murni (`src/models/`), seed data (`src/data/`), dan state reaktif (`src/services/`). |

## Tips Membaca Kode

1. **Mulai dari `src/app/app.config.ts` lalu `src/routing/app.routes.ts`**: Peta rute adalah pusat navigasi; memahami relasi parent (`UserTasksComponent`) dan child (`TasksComponent`, `NewTaskComponent`) membuat seluruh aliran input dan resolver langsung jelas.
2. **Lacak satu klik dari sidebar hingga ke tampilan**: Ikuti perjalanan URL `/users/user-1/tasks?order=asc` dari `users.html` -> `app.routes.ts` -> `user-resolvers.ts` -> `user-tasks.ts` -> `tasks.ts`.
