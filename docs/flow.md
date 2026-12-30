# Alur Flow Aplikasi — Bagian 2 (Easy Task)

Dokumen ini menjelaskan alur kerja aplikasi `angular-essentials` secara ringkas, mulai dari aplikasi dijalankan sampai data tersimpan di `localStorage`.

## 1. Alur Startup (Bootstrap)

```mermaid
flowchart LR
  index["src/index.html (<app-root>)"] --> main["src/main.ts (bootstrapApplication)"]
  main --> config["src/app/app.config.ts (Zoneless + Storage DI)"]
  config --> app["src/app/app.ts (App Component)"]
```

1. Browser membuka `src/index.html` yang berisi tag `<app-root></app-root>`.
2. `src/main.ts` menjalankan `bootstrapApplication(App, appConfig)`.
3. `src/app/app.config.ts` mendaftarkan zoneless change detection, router, dan `TASK_STORAGE_TOKEN` → `LocalStorageTaskStorage`.
4. Angular merender root component `App` ke dalam `<app-root>`.

## 2. Alur Komponen & Data

```mermaid
flowchart TD
  App["App (selectedUserId)"] --> Header["HeaderComponent"]
  App -- "[user], [selected]" --> User["UserComponent"]
  User -- "(select) userId" --> App
  App -- "[userId], [name]" --> Tasks["TasksComponent"]
  Tasks -- "[task]" --> Task["TaskComponent"]
  Tasks -- "[userId]" --> NewTask["NewTaskComponent"]
  NewTask -- "(close)" --> Tasks
  Tasks --> Service["TasksService (Signal)"]
  Task --> Service
  NewTask --> Service
  Service --> Storage["LocalStorageTaskStorage"]
```

## 3. Alur Interaksi Utama

1. **Pilih User**
   - User klik salah satu item di `UserComponent`.
   - `UserComponent` emit `select` membawa `userId` ke `App`.
   - `App` update signal `selectedUserId` → `selectedUser` otomatis berubah → `TasksComponent` tampil.

2. **Tampilkan Task User**
   - `TasksComponent` menerima `userId` dan `name`.
   - `selectedUserTasks` (`computed`) mengambil task milik user tersebut dari `TasksService`.
   - Setiap item dirender oleh `TaskComponent` (tanggal diformat pakai `DatePipe`).

3. **Tambah Task Baru**
   - Klik **Add Task** di `TasksComponent` → `isAddingTask` jadi `true` → `NewTaskComponent` muncul.
   - Input form terhubung lewat `[(ngModel)]` ke signal (`enteredTitle`, `enteredSummary`, `enteredDate`).
   - Submit form memanggil `TasksService.addTask(...)` → signal task ter-update → tersimpan ke `localStorage` → emit `close`.

4. **Selesaikan Task**
   - Klik **Complete** di `TaskComponent`.
   - Memanggil `TasksService.removeTask(taskId)` → task dihapus dari signal → perubahan disimpan ke `localStorage`.
