# Alur Komponen & Reaktivitas — Components Deep Dive (Section 6)

Diagram berikut menggambarkan komposisi widget dashboard, *content projection* (`ng-content`), *signal queries* (`viewChild` / `contentChild`), serta siklus hidup (`DestroyRef`, `effect`, `afterNextRender`).

![Alur Flow](./flow.png)

## Ringkasan Alur

1. `app-root` merender `app-header` dan tiga kartu `app-dashboard-item` yang menerima metadata `image` & `title` melalui signal `input.required()`, lalu memproyeksikan konten widget lewat `ng-content`.
2. `app-header` dan `app-new-ticket` sama-sama memakai `button[appButton]` (*attribute selector*) dengan *multi-slot projection*: header mengirim ikon kustom lewat `ngProjectAs="icon"`, sedangkan form memakai *fallback* bawaan `→`.
3. `app-server-status` memulai interval status di `ngOnInit()`, membersihkannya dengan `DestroyRef.onDestroy()`, mencatat perubahan lewat `effect()`, dan merekam waktu mount browser lewat `afterNextRender()`.
4. `app-tickets` membaca dan memperbarui state reaktif melalui `TicketsService`: `app-new-ticket` menangkap input via `model()` (`app-rect-input`), `app-control` (`host` + `contentChild`), dan `viewChild('ticketForm')`, sementara `app-ticket` menangani ekspansi detail dan penutupan tiket.
