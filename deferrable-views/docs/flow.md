# Alur Code Splitting & Deferrable Views (Section 15)

Diagram berikut membandingkan pemuatan awal (*initial bundle*), lazy chunk berbasis rute (`loadComponent` / `loadChildren`), serta pemuatan komponen berbasis template `@defer`.

![Alur Flow](./flow.png)

## Ringkasan Alur

1. **Initial Bundle Ringan**: Hanya `AppComponent` dan `HomeComponent` (termasuk blok `@placeholder`) yang dimuat saat startup.
2. **Route-Based Lazy Loading**: Rute `/analytics` menggunakan `loadComponent` untuk memuat satu standalone component terpisah, sedangkan `/reports` menggunakan `loadChildren` untuk memuat seluruh tabel rute fitur secara dinamis.
3. **Template `@defer` dengan Interaction Trigger**: `InteractiveWidgetComponent` tetap di luar bundle awal hingga pengguna benar-benar mengklik tombol `#loadTrigger`.
4. **Template `@defer` dengan Viewport + Prefetch**: `HeavyOfferComponent` di-prefetch saat browser idle (`prefetch on idle`) lalu dirender begitu area placeholder masuk ke viewport, dengan transisi mulus melalui `@loading (minimum 300ms)` dan fallback `@error`.
