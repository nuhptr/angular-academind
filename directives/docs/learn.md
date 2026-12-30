# Cara Baca Kode per Topik — Bagian 7 (Directives Deep Dive)

Urutan membaca file di `src/` mengikuti alur topik pada Bagian 7 course Udemy.

| # | Topik | File yang Dibaca | Fokus yang Dilihat |
| - | - | - | - |
| 1 | **Model & Seed Data** | `models/permission.ts`, `models/resource.ts`, `data/learning-resources.ts` | Tipe union `Permission`, kontrak `LearningResource`, dan daftar tautan belajar. |
| 2 | **State Autentikasi dengan Signal** | `services/auth.ts` | `AuthService` dengan `activePermission = signal<Permission>('guest')`, `authenticate()`, dan `logout()`. |
| 3 | **Attribute Directive Sederhana (`LogDirective`)** | `directives/log.ts` | `selector: '[appLog]'`, host listener `(click)`, dan `inject(ElementRef)` untuk mengakses elemen DOM host. |
| 4 | **Attribute Directive + Host Directive Composition** | `directives/safe-link.ts`, `components/learning-resources/learning-resources.html` | `selector: 'a[appSafeLink]'`, `input()` dengan `alias`, `hostDirectives: [LogDirective]`, dan modifikasi `href` saat klik. |
| 5 | **Structural Directive (`AuthDirective`)** | `directives/auth.ts`, `app/app.html` | Sintaks `*appAuth="'admin'"`, injeksi `TemplateRef` + `ViewContainerRef`, dan `effect()` untuk render/hapus view secara reaktif. |
| 6 | **Komponen Form & Integrasi Root** | `components/auth/auth.ts`, `components/auth/auth.html`, `app/app.ts` | `[(ngModel)]` ke signal, `hostDirectives` pada komponen, dan gabungan `*appAuth` + `appLog`. |

## Tips Cepat Membaca

- **Bandingkan `SafeLinkDirective` dan `AuthDirective`**: `SafeLinkDirective` mengubah perilaku elemen yang sudah ada (attribute directive), sedangkan `AuthDirective` menambah/menghapus elemen dari DOM lewat `TemplateRef` & `ViewContainerRef` (structural directive).
- **Perhatikan `hostDirectives: [LogDirective]`**: ini cara modern Angular untuk membagikan perilaku directive ke komponen atau directive lain tanpa mewarisi class.
