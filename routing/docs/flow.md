# Alur Routing Multi-Halaman (Section 14)

Diagram berikut menjelaskan bagaimana URL browser diproses oleh Angular Router mulai dari pencocokan rute, eksekusi resolver dan guard, hingga dirender pada nested `RouterOutlet`.

![Alur Flow](./flow.png)

## Ringkasan Alur

1. **Konfigurasi Router**: `src/app/app.config.ts` mengaktifkan `withComponentInputBinding()` agar route params, query params, dan data resolver otomatis masuk ke signal `input()`, serta `paramsInheritanceStrategy: 'always'` agar child route mewarisi `:userId`.
2. **Navigasi Sidebar**: `UsersComponent` memakai `routerLink` dan `routerLinkActive` untuk berpindah antar rute `/users/:userId/tasks`.
3. **Resolver Parent & Child**: `resolveUserName` dan `resolveUserTitle` berjalan sebelum `UserTasksComponent` aktif; `resolveUserTasks` berjalan ulang setiap kali `:userId` atau query param `?order` berubah.
4. **Guard Keluar Halaman**: `canLeaveEditPage` mencegat perpindahan rute dari `NewTaskComponent` ketika form masih berisi draft yang belum di-submit.
5. **Navigasi Programatik**: Setelah submit sukses, `NewTaskComponent` memanggil `router.navigate(..., { replaceUrl: true })` agar tombol Back browser tidak kembali ke form kosong.
