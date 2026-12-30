# Cara Baca Kode per Topik — Bagian 4 (Essentials Practice — Investment Calculator)

Urutan membaca file di `src/` mengikuti alur pembangunan kalkulator investasi dari awal sampai selesai.

| # | Topik | File yang Dibaca | Fokus yang Dilihat |
| - | - | - | - |
| 1 | **Bootstrap & Zoneless Setup** | `src/main.ts` → `src/app/app.config.ts` → `src/app/app.ts` | Standalone bootstrap dan `provideZonelessChangeDetection()`. |
| 2 | **Domain Models** | `src/models/investment.ts` & `src/models/index.ts` | Kontrak `InvestmentInput` dan `AnnualInvestmentResult` tanpa logika bisnis. |
| 3 | **Signal-Backed Form (`ngModel`)** | `src/components/user-input/user-input.ts` & `user-input.html` | Two-way binding `[(ngModel)]` langsung ke `signal()` dan konversi angka saat `(ngSubmit)`. |
| 4 | **Service & Read-Only Signal** | `src/services/investment.ts` | Perhitungan bunga majemuk tahunan serta pola `private signal` + `asReadonly()`. |
| 5 | **Tabel Hasil & `CurrencyPipe`** | `src/components/investment-results/investment-results.ts` & `investment-results.html` | `@if (...; as annualResults)`, `@else`, `@for (...; track row.year)`, dan format mata uang `currency`. |
| 6 | **Komposisi Root Component** | `src/app/app.ts` & `src/app/app.html` | Komponen induk tetap ramping karena komunikasi antar-komponen terjadi lewat `InvestmentService`. |

## Tips Cepat Membaca

- **Perhatikan pemisahan tanggung jawab**: `UserInputComponent` hanya menangani form, `InvestmentService` hanya menghitung dan menyimpan state, dan `InvestmentResultsComponent` hanya menampilkan data.
- **Bandingkan dengan Section 2**: alih-alih oper data bolak-balik lewat `input()`/`output()` di `App`, service + read-only signal membuat `App` jauh lebih bersih.
