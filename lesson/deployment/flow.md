# Alur Deployment Angular: CSR, SSR, & SSG (Section 16)

![Alur Flow](./flow.png)

## Menghindari Client-Server Hydration Mismatch

Saat memakai **SSR** atau **SSG**, HTML yang dihasilkan server harus identik dengan struktur DOM awal yang diharapkan Angular di browser. Agar tidak terjadi hydration mismatch (`NG0500`):

1. **Hindari API khusus browser saat render awal**: Jangan akses `window`, `document`, atau `localStorage` langsung di constructor/template tanpa guard (`afterNextRender()` atau `isPlatformBrowser(platformId)`).
2. **Jangan render nilai non-deterministik di server & client secara berbeda**: Hindari `Math.random()` atau `new Date()` yang berubah antara waktu render server dan waktu hydration browser; gunakan `TransferState` bila perlu membagikan hasil dari server.
3. **Pastikan HTML valid**: Browser otomatis memperbaiki tag HTML tidak valid (misalnya `p` di dalam `p`, atau `table` tanpa `tbody`), yang bisa membuat struktur DOM berbeda dari ekspektasi hydration Angular.
