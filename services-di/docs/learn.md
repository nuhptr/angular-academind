# Panduan Belajar — Section 9: Services & Dependency Injection

| Topik | File untuk Dibaca | Fokus Utama |
| --- | --- | --- |
| Custom `InjectionToken` & Domain Model | `src/models/task.ts` | Definisi `TASK_STATUS_OPTIONS` untuk token non-class dan tipe murni `Task`, `TaskStatus`, `LogEntry`. |
| Value Provider (`useValue`) | `src/data/task-status-options.ts` | Cara membungkus data statis menjadi `Provider` (`taskStatusOptionsProvider`) yang siap disuntikkan. |
| Root Service dengan Signal | `src/services/logging.ts` | `@Injectable({ providedIn: 'root' })` dan `asReadonly()` agar state hanya diubah lewat method service. |
| Service-into-Service DI | `src/services/tasks.ts` | `TasksService` menyuntikkan `LoggingService` dengan `inject(LoggingService)` tanpa boilerplate constructor. |
| Element Injector (`providers` di Component) | `src/components/tasks-list/tasks-list.ts` | Memasang `providers: [taskStatusOptionsProvider]` di level komponen serta memfilter task dengan `computed()`. |
| Konsumsi Root + Element Injector | `src/components/task-item/task-item.ts` | Menggabungkan `inject(TasksService)` (root) dan `inject(TASK_STATUS_OPTIONS)` (parent element injector). |
| Integrasi Komponen & Live Log | `src/app/app.ts`, `src/app/app.html` | Melihat efek perubahan state lintas komponen secara real-time dalam mode zoneless. |

## Tips Membaca Kode

1. Coba pindahkan atau hapus `providers: [taskStatusOptionsProvider]` di `tasks-list.ts` untuk memahami error `NullInjectorError` saat `TaskItemComponent` mencari token di Element Injector.
2. Perhatikan bagaimana `NewTaskComponent`, `TasksListComponent`, dan `TaskItemComponent` berbagi instance `TasksService` yang sama tanpa perlu meneruskan `@Input`/`@Output` ke `AppComponent`.
