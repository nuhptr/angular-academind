# Panduan Belajar — Section 16: Deployment (CSR, SSR, & SSG)

Section 16 membahas cara menyiapkan build produksi Angular dan memilih strategi rendering yang tepat sesuai kebutuhan SEO, performa awal, serta infrastruktur hosting.

## Perbandingan CSR vs SSR vs SSG

| Aspek | CSR (Client-Side Rendering) | SSR (Server-Side Rendering) | SSG (Static Site Generation) |
| --- | --- | --- | --- |
| **Cara Kerja** | Browser mengunduh HTML kosong + JS bundle, lalu merender UI. | Server merender HTML untuk setiap request, lalu browser melakukan hydration. | HTML tiap route di-prerender sekali saat build time. |
| **Kecepatan Initial Load** | Lebih lambat di jaringan pelan (menunggu JS). | Cepat (HTML langsung tampil). | Paling cepat (langsung dari CDN). |
| **SEO & Social Preview** | Terbatas untuk crawler non-JS. | Sangat baik (konten dinamis selalu up-to-date). | Sangat baik (HTML statis penuh). |
| **Infrastruktur** | Static host / CDN saja (murah & simpel). | Butuh Node.js / Edge server runtime. | Static host / CDN saja. |
| **Cocok Untuk** | Dashboard internal, SaaS di balik login. | E-commerce, portal berita, konten personalisasi. | Blog, dokumentasi, landing page. |

## Perintah CLI Utama

- **Aktifkan SSR & Prerendering**: `ng add @angular/ssr` (menambahkan konfigurasi server routes, `provideClientHydration()`, dan entry point server).
- **Production Build**: `bun run build` (menjalankan `ng build` dengan optimasi produksi, tree-shaking, minifikasi, dan hashing nama file).

## Production Checklist

1. **Verifikasi Budget & Bundle Size**: Pastikan tidak ada library berat yang tidak terpakai masuk ke initial bundle; manfaatkan lazy-loaded routes dan `@defer`.
2. **Routing Fallback untuk CSR**: Konfigurasi rewrite server/CDN agar semua path diarahkan ke `index.html` sehingga refresh pada nested route tidak mengembalikan `404`.
3. **Konfigurasi Environment & Security Headers**: Pastikan endpoint API mengarah ke produksi, source map tidak terekspos ke publik bila sensitif, serta aktifkan HTTPS dan caching header untuk aset ber-hash.
