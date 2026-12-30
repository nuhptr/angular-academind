# Alur Flow Aplikasi — Bagian 3 (Easy Task dengan NgModules)

Dokumen ini memvisualisasikan bagaimana arsitektur `NgModule` tradisional (`AppModule`, `SharedModule`, dan `TasksModule`) dijalankan dan berkomunikasi di Angular 21.

## Diagram Arsitektur Modul & Komponen

![Alur Flow](./flow.png)

## Ringkasan Alur

1. **Bootstrap Modul**: `src/main.ts` memanggil `platformBrowser().bootstrapModule(AppModule)` untuk memulai aplikasi dari `AppModule`.
2. **Deklarasi Root**: `AppModule` mendeklarasikan `App`, `HeaderComponent`, dan `UserComponent`, serta mengimpor `BrowserModule`, `SharedModule`, dan `TasksModule`.
3. **Berbagi Komponen UI**: `SharedModule` mendeklarasikan sekaligus mengekspor `CardComponent` agar bisa dipakai di `UserComponent` (milik `AppModule`) maupun `TaskComponent` (milik `TasksModule`).
4. **Enkapsulasi Fitur**: `TasksModule` mengelompokkan `TasksComponent`, `TaskComponent`, dan `NewTaskComponent` bersama `CommonModule` (`DatePipe`) dan `FormsModule` (`[(ngModel)]`), lalu hanya mengekspor `TasksComponent` sebagai pintu masuk ke `AppModule`.
5. **State Reaktif Terpusat**: Seluruh komponen task menyuntikkan `TasksService` (`providedIn: 'root'`) sehingga daftar task tetap sinkron melalui Angular Signals.
