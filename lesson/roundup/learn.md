# Panduan Belajar — Section 17: Roundup & Peta Section 18–46

Section 17 merangkum seluruh fondasi **Modern Angular 21** yang sudah dipelajari dari Section 2–16 sekaligus membantu menentukan bagian mana dari materi lama (Section 18–46) yang perlu dilewati atau cukup dilihat sekilas.

## Pilar Modern Angular 21 (Wajib Dikuasai)

| Pilar Modern | Pengganti Pola Lama | Kenapa Penting |
| --- | --- | --- |
| **Standalone Components** | `NgModule` boilerplate | Struktur lebih ramping, tree-shaking lebih optimal, dan lazy loading langsung per komponen/route. |
| **Signals (`signal`, `computed`, `input`, `output`)** | `@Input()`/`@Output()` + mutasi bebas | Reaktivitas granular yang mudah ditelusuri dan menjadi fondasi performa Angular modern. |
| **Zoneless Change Detection** | `zone.js` monkey-patching | Mengurangi overhead runtime dan menghindari pengecekan ulang seluruh pohon komponen. |
| **Built-in Control Flow & `@defer`** | `*ngIf`, `*ngFor`, manual lazy component | Sintaks lebih bersih, type-safe, dan lazy-load template langsung di level markup. |
| **Functional Guards & Interceptors** | Class-based `CanActivate` / `HttpInterceptor` | Lebih ringkas dengan `inject()`, minim boilerplate, dan mudah dikomposisikan. |

## Panduan Section 18–46 (Legacy Archive)

| Kategori | Topik di Section 18–46 | Rekomendasi |
| --- | --- | --- |
| **Lewati (Sudah Digantikan)** | Course Project lama berbasis `NgModule`, `*ngIf`/`*ngFor`, `HttpInterceptor` berbasis class, dan pola lama sebelum Signals. | **Skip** — seluruh konsep intinya sudah tercakup lebih modern di Section 2–16. |
| **Cukup Skim (Konsep Masih Relevan)** | **Authentication (JWT / Guards)**, **NgRx (State Management / SignalStore)**, **Unit Testing (Vitest/Jasmine)**, **Animations**, dan **PWA/Service Workers**. | **Skim sesuai kebutuhan proyek** — ambil konsep arsitekturnya, lalu terapkan dengan sintaks Standalone + Signals + `inject()`. |

## Langkah Selanjutnya

- Jika mengerjakan proyek baru, jadikan pola di Section 2–16 (Standalone + Signals + Zoneless + Functional API) sebagai standar default.
- Jika masuk ke codebase enterprise lama, gunakan pemahaman dari Section 3 (`modules`) dan skim bagian NgRx/Auth bila proyek tersebut memakainya.
