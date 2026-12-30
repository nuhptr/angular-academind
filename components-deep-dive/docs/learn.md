# Panduan Belajar — Components Deep Dive (Section 6)

| Topik Section 6 | File yang Dibaca | Fokus Utama |
| --- | --- | --- |
| Component Decomposition & Projection | `src/app/app.html`, `src/components/dashboard-item/` | Memecah dashboard menjadi widget kecil dan membungkusnya dengan `<ng-content />`. |
| Attribute Selector & Multi-Slot Projection | `src/components/button/`, `src/components/header/` | Selector `button[appButton], a[appButton]`, `ngProjectAs="icon"`, dan *fallback content* pada `<ng-content select="icon">`. |
| Host Element Bindings & `contentChild()` | `src/components/control/` | Binding `class` & `(click)` via `host: { ... }`, `select="input, textarea"`, serta akses elemen terproyeksi dengan `contentChild()`. |
| Lifecycle Hooks, `DestroyRef`, `effect()` & `afterNextRender()` | `src/components/server-status/` | Membersihkan `setInterval` via `DestroyRef.onDestroy()`, reaksi efek samping via `effect()`, dan eksekusi pasca-render via `afterNextRender()`. |
| Dynamic Styles & `@for` Chart | `src/components/traffic/`, `src/data/dummy-traffic.ts` | Menghitung persentase tinggi bar dengan `[style.height]` dari dataset murni. |
| `viewChild()`, Template Variables & Custom `model()` | `src/components/new-ticket/`, `src/components/rect-input/` | Query elemen form dengan `viewChild()`, variabel template `#ticketForm` / `#inputControl`, dan *two-way binding* kustom memakai `model()`. |
| Reactive State & Expandable List Item | `src/services/tickets.ts`, `src/components/tickets/`, `src/components/ticket/` | Mengelola daftar tiket memakai `signal()` + `computed()`, `@for` dengan `@empty`, serta toggle detail per tiket. |

## Tips Membaca Kode

1. Mulai dari `src/app/app.html` lalu telusuri setiap komponen ke bawah (`dashboard-item` -> `server-status`, `traffic`, `tickets`) agar terlihat jelas bagaimana `ng-content` menjaga komponen tetap ramping.
2. Bandingkan pemakaian `button[appButton]` di `header/header.html` (mengisi slot `icon`) dan `new-ticket/new-ticket.html` (membiarkan slot kosong sehingga *fallback* muncul), lalu amati perbedaan `viewChild` vs `contentChild` antara `new-ticket.ts` dan `control.ts`.
