# Alur Dependency Injection (Section 9 — Services & DI)

![Alur Flow](./flow.png)

## Ringkasan Alur

1. **Root Environment Injector** menyediakan satu instance singleton `LoggingService` dan `TasksService` untuk seluruh aplikasi (`providedIn: 'root'`).
2. **Service-into-Service DI**: `TasksService` menyuntikkan `LoggingService` lewat `inject(LoggingService)` sehingga setiap `addTask` dan `updateTaskStatus` otomatis mencatat log berstempel waktu.
3. **Element Injector**: `app-tasks-list` mendaftarkan `taskStatusOptionsProvider` di `providers: [...]` agar token `TASK_STATUS_OPTIONS` hanya tersedia untuk dirinya dan turunannya.
4. **Resolution Hierarchy**: Saat `app-task-item` memanggil `inject(TASK_STATUS_OPTIONS)`, Angular menemukannya di Element Injector milik parent (`app-tasks-list`), sedangkan `inject(TasksService)` naik hingga Root Injector.
5. **Reactive UI (Zoneless)**: Perubahan signal di `TasksService` dan `LoggingService` langsung memperbarui daftar tugas terfilter dan panel log di `app-root`.
