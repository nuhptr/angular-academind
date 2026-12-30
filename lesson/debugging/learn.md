# Panduan Belajar — Section 5: Debugging Angular

Section 5 berfokus pada cara membaca pesan error Angular secara sistematis, melacak bug logika tanpa menebak-nebak, serta memakai **Angular DevTools** untuk inspeksi komponen dan performa.

## Peta Topik

| Topik | Alat / Fokus Utama | Poin Penting yang Dipelajari |
| --- | --- | --- |
| **Error Messages** | Terminal CLI & Browser Console (`NG0xxx`) | Membedakan compile-time template error vs runtime error; membaca baris pertama stack trace di file `src/` sebelum melihat internal framework. |
| **Logical Errors & Breakpoints** | Browser DevTools (`Sources`, Watch, Call Stack) | Memasang breakpoint kondisional, `Step Over` / `Step Into` saat data tidak sesuai harapan (misal hasil kalkulasi meleset tanpa error). |
| **Angular DevTools Component Tree** | Ekstensi Chrome/Firefox **Angular DevTools** | Menelusuri struktur pohon komponen, melihat nilai `input()`, `signal()`, serta mengedit state langsung untuk menguji reaksi UI. |
| **Profiling** | Tab **Profiler** di Angular DevTools | Merekam siklus Change Detection, melihat komponen mana yang ikut diperiksa ulang, dan mengidentifikasi bottleneck performa. |

## Tips Praktis

- **Jangan abaikan peringatan compiler**: Angular strict template checking menangkap mayoritas typo binding sebelum kode sempat jalan di browser — selalu jalankan `tsc --noEmit` atau perhatikan output `ng serve`.
- **Kombinasikan Breakpoint + Signal Inspector**: Saat nilai di UI tidak berubah, cek dulu apakah Signal sudah dipanggil dengan `()` di template, lalu pasang breakpoint di tempat `.set()` atau `.update()` dipanggil.
