# Alur Flow Aplikasi — Bagian 8 (Pipes Deep Dive)

Dokumen ini menjelaskan alur transformasi data menggunakan built-in `DatePipe` serta custom pure pipe `TemperaturePipe` dan `SortPipe` di project `pipes`.

## Diagram Alur

![Alur Flow](./flow.png)

## Ringkasan Alur Utama

1. **Bootstrap**: `src/main.ts` menjalankan `App` dengan `provideZonelessChangeDetection()` dari `src/app/app.config.ts`.
2. **Built-in Pipe (`DatePipe`)**: `currentDate` diformat di template menggunakan `date: 'medium'`.
3. **Custom Conversion Pipe (`TemperaturePipe`)**:
   - Data suhu kota (`New York`, `Berlin`, `Paris`, `Chicago`) dari `src/data/temperatures.ts` dikonversi dari Celsius ke Fahrenheit (`temp: 'cel' : 'fah'`) dan juga ditampilkan dalam Celsius (`temp: 'cel'`).
4. **Custom Pure Array Pipe (`SortPipe`) & Immutability**:
   - `historicTemperatures()` disalin (`[...items]`) lalu diurutkan tanpa memutasi array asal.
   - Saat tombol suhu diklik (`onResetTemperature`) atau tombol **Reset All** ditekan, signal diperbarui dengan referensi array baru agar pure pipe `SortPipe` otomatis dievaluasi ulang oleh Angular.
