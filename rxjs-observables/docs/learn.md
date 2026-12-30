# Panduan Belajar — Section 11: RxJS Observables & Signals Interop

| Topik | File untuk Dibaca | Fokus Utama |
| --- | --- | --- |
| Membuat Custom Observable & Teardown | `src/services/custom-stream.ts` | Penggunaan `new Observable((subscriber) => ...)`, pemanggilan `next()`, `complete()`, dan return cleanup `clearInterval`. |
| RxJS Creation Function & Operator | `src/services/custom-stream.ts` | Penggunaan `interval(1000)` digabung `.pipe(map(...))` untuk transformasi stream sebelum disubscribe. |
| Konversi Signal → Observable | `src/app/app.ts` | Penggunaan `toObservable(this.clickCount)` dari `@angular/core/rxjs-interop` untuk bereaksi terhadap perubahan Signal sebagai stream. |
| Konversi Observable → Signal | `src/app/app.ts`, `src/app/app.html` | Penggunaan `toSignal(this.interval$, { initialValue: 0 })` agar template membaca data stream tanpa `AsyncPipe` atau unsubscribe manual. |
| Manajemen Lifecycle & Cleanup | `src/app/app.ts` | Penggunaan `DestroyRef` (`destroyRef.onDestroy(...)`) untuk membersihkan subscription manual saat komponen dihancurkan. |

## Tips Membaca Kode

1. Mulai dari `src/services/custom-stream.ts` untuk memahami bagaimana Observable dibuat dan dibersihkan secara mandiri sebelum melihat pemakaiannya di komponen.
2. Bandingkan alur `toSignal` (otomatis dibersihkan Angular) dengan alur manual `.subscribe()` + `DestroyRef` di `src/app/app.ts` agar jelas kapan memilih masing-masing pendekatan.
