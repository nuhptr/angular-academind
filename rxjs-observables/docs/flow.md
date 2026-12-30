# Alur Kerja RxJS Observables & Signals Interop

![Alur Flow](./flow.png)

## Ringkasan Alur

1. `CustomStreamService` menyediakan dua sumber stream: `interval(1000)` yang ditransformasi dengan operator `map`, serta custom `Observable<string>` dengan fungsi teardown `clearInterval`.
2. `interval$` dikonversi menjadi Signal melalui `toSignal(...)` sehingga template `app-root` dapat membacanya secara reaktif dan Angular otomatis menghentikan subscription saat komponen dihancurkan.
3. `clickCount` (Signal) dikonversi menjadi Observable melalui `toObservable(...)` lalu disubscribe untuk mencatat setiap perubahan ke `clickLogs`.
4. Semua subscription manual (`clickCount$` dan custom heartbeat stream) didaftarkan pada `DestroyRef.onDestroy(...)` untuk mencegah memory leak.
