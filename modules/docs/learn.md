# Cara Baca Kode per Topik — Bagian 3 (Working with Modules)

Urutan membaca file di `src/` mengikuti alur migrasi aplikasi Easy Task ke arsitektur `NgModule`.

| # | Topik | File yang Dibaca | Fokus yang Dilihat |
| - | - | - | - |
| 1 | **Bootstrap dengan `NgModule`** | `src/main.ts` → `src/app/app.module.ts` | Penggunaan `platformBrowser().bootstrapModule(AppModule)` dan properti `bootstrap: [App]`. |
| 2 | **Deklarasi Non-Standalone** | `src/app/app.ts`, `src/components/header/header.ts`, `src/components/user/user.ts` | Flag `standalone: false` agar komponen didaftarkan di `declarations` milik `AppModule`. |
| 3 | **Shared Module** | `src/components/card/shared.module.ts` & `src/components/card/card.ts` | Pola `declarations` + `exports` untuk membagikan `CardComponent` lintas modul. |
| 4 | **Feature Module (`TasksModule`)** | `src/components/tasks/tasks.module.ts` | Pemisahan fitur task, impor `CommonModule` (untuk `DatePipe`) dan `FormsModule` (untuk `ngModel`), serta hanya mengekspor `TasksComponent`. |
| 5 | **Komponen Fitur Task** | `src/components/tasks/tasks.ts`, `task/task.ts`, `new-task/new-task.ts` | Bagaimana komponen dalam satu `NgModule` saling mengenali selector tanpa `imports` di tiap komponen. |
| 6 | **Models, Data & Service** | `src/models/`, `src/data/`, `src/services/tasks.ts` | Pemisahan SOLID dan penggunaan `TasksService` (`providedIn: 'root'`) dengan Signals yang tetap bekerja di arsitektur `NgModule`. |

## Tips Cepat Membaca

- **Bandingkan `app.module.ts` dengan `tasks.module.ts`**: perhatikan bahwa `BrowserModule` hanya diimpor sekali di `AppModule`, sedangkan feature module memakai `CommonModule`.
- **Cek `exports` di tiap modul**: sebuah komponen dari modul lain hanya bisa dipakai di template jika modul asalnya mengekspor komponen tersebut.
