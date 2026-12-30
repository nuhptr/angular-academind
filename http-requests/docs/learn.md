# Panduan Belajar — Section 12: HTTP Requests & Interceptors

| Topik | File untuk Dibaca | Fokus Utama |
| --- | --- | --- |
| Registrasi `HttpClient` & Interceptors | `src/app/app.config.ts` | Penggunaan `provideHttpClient(withInterceptors([loggingInterceptor, mockPlacesApiInterceptor]))` di aplikasi standalone. |
| Functional Logging Interceptor | `src/interceptors/logging.ts` | Pola `HttpInterceptorFn`, inspeksi `HttpEventType.Response`, serta logging error dengan `tap`. |
| Mock REST API & Simulasi Error | `src/interceptors/mock-places-api.ts` | Mengembalikan `HttpResponse` dengan `of(...).pipe(delay(250))` dan menyimulasikan `HttpErrorResponse` status 500. |
| Optimistic Update & Rollback | `src/services/places.ts` | Snapshot `previousPlaces`, update Signal sebelum HTTP selesai, dan rollback di `catchError` untuk `PUT` dan `DELETE`. |
| Global Error Handling | `src/services/error.ts`, `src/components/error-modal/error-modal.ts` | Menyimpan state error global di service dan menampilkannya lewat modal reaktif di `app-root`. |
| Konsumsi HTTP di Komponen | `src/components/available-places/available-places.ts`, `src/components/user-places/user-places.ts` | State `isFetching`, `errorMessage`, dan cleanup subscription menggunakan `DestroyRef`. |

## Tips Membaca Kode

1. Baca `src/app/app.config.ts` dan `src/interceptors/` terlebih dahulu untuk melihat urutan eksekusi interceptor dari request keluar hingga response kembali.
2. Coba aktifkan tombol **Simulate HTTP 500** di aplikasi lalu klik kartu destinasi — perhatikan bagaimana kartu muncul/hilang seketika lalu otomatis kembali (rollback) sambil memunculkan modal error.
