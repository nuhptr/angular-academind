# Alur Kerja HttpClient, Interceptors & Optimistic Updates

![Alur Flow](./flow.png)

## Ringkasan Alur

1. Komponen `app-available-places` dan `app-user-places` memanggil method `PlacesService` untuk memuat (`GET`), menambah (`PUT`), atau menghapus (`DELETE`) destinasi.
2. Sebelum request `PUT` atau `DELETE` selesai, `PlacesService` menyimpan snapshot `previousPlaces` dan langsung memperbarui `userPlacesState` secara optimistis agar UI terasa instan.
3. Request melewati rantai functional interceptors (`provideHttpClient(withInterceptors(...))`): `loggingInterceptor` mencatat method/URL/status, lalu `mockPlacesApiInterceptor` menyimulasikan respons REST API dengan jeda 250ms.
4. Jika mode simulasi error aktif (HTTP 500), operator `catchError` di `PlacesService` mengembalikan state ke `previousPlaces` (rollback) dan memicu `ErrorService.showError(...)` untuk menampilkan `app-error-modal`.
