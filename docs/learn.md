# Cara Baca Kode per Topik — Bagian 2 (Angular Essentials)

Urutan membaca file di `angular-essentials/src/` mengikuti alur topik di Bagian 2 course Udemy.

| # | Topik | File yang Dibaca | Fokus yang Dilihat |
| - | - | - | - |
| 1 | **Bootstrap & Component Dasar** | `index.html` → `main.ts` → `app/app.ts` → `components/header/` | Bagaimana `<app-root>` dijalankan oleh `bootstrapApplication` dan struktur `@Component`. |
| 2 | **Data & Model** | `models/user.ts`, `models/task.ts`, `data/dummy-users.ts`, `data/dummy-tasks.ts` | Pemisahan tipe/interface (`models/`) dan data awal (`data/`). |
| 3 | **Signal Inputs, Outputs & Computed** | `components/user/user.ts` & `user.html` | `input.required()`, `output()`, `computed()` untuk `imagePath`, dan dynamic class `[class.*]`. |
| 4 | **Control Flow (`@for`, `@if`, `@else`)** | `app/app.ts` & `app/app.html` | Render daftar user dengan `@for (...; track user.id)` dan conditional render `@if / @else`. |
| 5 | **Content Projection (`ng-content`)** | `components/shared/card/card.ts` & `card.html` | Wrapper reusable `<app-card>` yang dipakai di `user.html` dan `task.html`. |
| 6 | **Menampilkan Task & Pipes** | `components/tasks/tasks.ts`, `tasks.html`, `components/task/task.ts`, `task.html` | `@for` + `@empty`, tombol *Complete*, dan `DatePipe` (`dueDate \| date: 'fullDate'`). |
| 7 | **Modal, Form & Two-Way Binding** | `components/new-task/new-task.ts` & `new-task.html` | `FormsModule`, `[(ngModel)]` ke signal, `(ngSubmit)`, dan emit `(close)`. |
| 8 | **Services & Dependency Injection** | `services/tasks.ts` & `app/app.config.ts` | `@Injectable({ providedIn: 'root' })`, `inject()`, dan state reactive pakai `signal()`. |
| 9 | **Simpan Data ke `localStorage`** | `models/task-storage.ts` & `data/local-storage-task-storage.ts` | Kontrak `TaskStoragePort` (`TASK_STORAGE_TOKEN`) dan implementasi `localStorage`. |
| 10 | **Unit Test Service** | `services/tasks.spec.ts` | Cara mengetes `TasksService` dengan storage tiruan (`InMemoryTaskStorage`) tanpa menyentuh `localStorage` asli. |

## Tips Cepat Membaca

- **Mulai dari `.html` lalu ke `.ts`** untuk komponen UI — biasanya lebih cepat paham data apa yang masuk (`input`), keluar (`output`), dan event apa yang dipicu.
- **Ikuti alur state di `TasksService`**: semua perubahan data (`addTask`, `removeTask`) terpusat di satu file ini.
