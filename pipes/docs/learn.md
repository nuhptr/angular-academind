# Cara Baca Kode per Topik — Bagian 8 (Pipes Deep Dive)

Urutan membaca file di `src/` mengikuti alur topik pada Bagian 8 course Udemy.

| # | Topik | File yang Dibaca | Fokus yang Dilihat |
| - | - | - | - |
| 1 | **Model & Data Awal** | `models/temperature.ts`, `data/temperatures.ts` | Tipe `TemperatureUnit`, `SortDirection`, `CityTemperature`, serta data suhu kota dan riwayat suhu. |
| 2 | **Built-in Pipe (`DatePipe`)** | `app/app.ts`, `app/app.html` | Impor `DatePipe` dari `@angular/common` dan penggunaan parameter `date: 'medium'`. |
| 3 | **Custom Value Pipe (`TemperaturePipe`)** | `pipes/temperature.ts`, `app/app.html` | `@Pipe({ name: 'temp' })`, implementasi `PipeTransform`, parameter `inputType` & `outputType`, serta konversi °C ↔ °F. |
| 4 | **Custom Array Pipe (`SortPipe`)** | `pipes/sort.ts` | `@Pipe({ name: 'sort' })`, generic `ItemType`, dan pembuatan salinan array `[...items]` agar tidak memutasi input. |
| 5 | **Pure Pipe & Immutable Update** | `app/app.ts`, `app/app.html` | Mengapa `onResetTemperature` menggunakan `.map(...)` untuk membuat referensi array baru sehingga pure `SortPipe` otomatis menghitung ulang hasil sort. |

## Tips Cepat Membaca

- **Selalu jaga pipe tetap `pure: true` (default)**: alih-alih mengubah `pure: false` yang mahal secara performa, buat referensi array baru saat mengubah state di Signal (`update` / `set`).
- **Rantai pipe (chaining)** di `app.html`: `historicTemperatures()` diurutkan dulu oleh `SortPipe`, lalu tiap angka diformat oleh `TemperaturePipe`.
