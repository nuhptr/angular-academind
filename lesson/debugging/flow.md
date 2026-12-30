# Alur Debugging Angular (Section 5)

![Alur Flow](./flow.png)

## Ringkasan Alur Debugging

1. **Baca Angular Error Code & Stack Trace**: Mulai dari terminal CLI (compile-time) atau Console browser (runtime). Kode `NG0xxx` (seperti `NG0100` atau `NG0200`) selalu mengarah langsung ke dokumentasi penyebab resminya.
2. **Pisahkan Masalah Template vs TypeScript**: Pastikan pemanggilan Signal di template memakai `()` dan nama properti/event cocok; untuk bug logika, telusuri alur data di service dan component TypeScript.
3. **Gunakan Breakpoint Browser DevTools**: Gunakan tab **Sources** (bukan hanya `console.log`) untuk menghentikan eksekusi per baris, memeriksa nilai variabel lokal, serta melacak urutan pemanggilan fungsi lewat Call Stack.
4. **Inspeksi dengan Angular DevTools**: Gunakan tab **Components** untuk mengintip hierarki komponen, nilai Signal, dan Injector Tree secara real-time, lalu tab **Profiler** untuk mendeteksi re-render yang terlalu sering atau berat.
