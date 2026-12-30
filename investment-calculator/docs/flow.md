# Alur Flow Aplikasi — Bagian 4 (Investment Calculator)

Dokumen ini menjelaskan alur data reaktif dari form input pengguna hingga tabel proyeksi investasi tahunan menggunakan Angular Signals dan `provideZonelessChangeDetection()`.

## Diagram Alur Komponen & Signal

![Alur Flow](./flow.png)

## Ringkasan Alur

1. **Bootstrap Zoneless**: `src/main.ts` menjalankan `bootstrapApplication(App, appConfig)` dengan `provideZonelessChangeDetection()` di `src/app/app.config.ts`.
2. **Input Parameter**: `UserInputComponent` mengikat empat input angka (`initialInvestment`, `annualInvestment`, `expectedReturn`, `duration`) ke signal melalui `[(ngModel)]`.
3. **Kalkulasi di Service**: Saat tombol **Calculate** ditekan, `onSubmit()` mengonversi nilai signal menjadi angka dan memanggil `InvestmentService.calculateInvestmentResults(...)`.
4. **Update Signal Read-Only**: `InvestmentService` menghitung bunga majemuk per tahun dan menyimpannya ke `resultsSignal`, lalu memaparkannya sebagai `results` (`asReadonly()`).
5. **Render Tabel Reaktif**: `InvestmentResultsComponent` membaca `results()` secara langsung; blok `@if`/`@else` dan `@for` otomatis merender baris tabel yang diformat dengan `CurrencyPipe`.
