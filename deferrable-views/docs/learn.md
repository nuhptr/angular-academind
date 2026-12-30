# Panduan Belajar — Section 15: Code Splitting & Deferrable Views

| Topik | File untuk Dibaca | Fokus Utama |
| :--- | :--- | :--- |
| Lazy Loading Rute (`loadComponent` & `loadChildren`) | `src/app/app.routes.ts`, `src/app/reports.routes.ts` | Memecah chunk halaman per rute dengan dynamic `import()` tanpa menambah ukuran `main.js`. |
| Konfigurasi Router Zoneless | `src/app/app.config.ts`, `src/app/app.html` | Menghubungkan navigasi eager dan lazy routes melalui `provideRouter(routes)` dan `routerLink`. |
| `@defer` Trigger Interaction | `src/components/home/home.html`, `src/components/interactive-widget/interactive-widget.ts` | Menunda unduhan komponen sampai tombol `#loadTrigger` diklik menggunakan `on interaction(loadTrigger)`. |
| `@defer` Viewport + Prefetch Idle | `src/components/home/home.html`, `src/components/heavy-offer/heavy-offer.ts` | Kombinasi `on viewport; prefetch on idle` bersama `@placeholder`, `@loading (minimum 300ms)`, dan `@error`. |
| Komponen Lazy Berdiri Sendiri | `src/components/analytics/analytics.ts`, `src/components/reports/reports.ts` | Struktur standalone component yang siap dipecah menjadi chunk terpisah oleh Angular compiler. |
| Model & Data Terpisah | `src/models/metric.ts`, `src/data/showcase-data.ts` | Pemisahan kontrak tipe (`src/models/`) dari data metrik dan penawaran (`src/data/`). |

## Tips Membaca Kode

1. **Bandingkan `app.routes.ts` dan `home.html`**: `app.routes.ts` menunjukkan code splitting pada level halaman/rute, sementara `home.html` menunjukkan code splitting granular pada level bagian template di dalam satu halaman.
2. **Perhatikan syarat `@defer`**: Komponen yang berada di dalam blok `@defer` (seperti `HeavyOfferComponent` dan `InteractiveWidgetComponent`) harus berupa standalone component dan tidak direferensikan di luar blok `@defer` pada template yang sama agar benar-benar terpisah ke lazy chunk.
