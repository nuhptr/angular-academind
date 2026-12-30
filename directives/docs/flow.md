# Alur Flow Aplikasi — Bagian 7 (Directives Deep Dive)

Dokumen ini menjelaskan alur kerja custom attribute directive, host directive, dan structural directive di project `directives`.

## Diagram Alur

![Alur Flow](./flow.png)

## Ringkasan Alur Utama

1. **Bootstrap**: `src/main.ts` menjalankan `App` dengan `provideZonelessChangeDetection()` dari `src/app/app.config.ts`.
2. **Attribute & Host Directive (`SafeLinkDirective` + `LogDirective`)**:
   - Setiap tautan di `LearningResourcesComponent` memasang `[appSafeLink]="resource.queryParam"`.
   - `SafeLinkDirective` mengomposisikan `LogDirective` melalui `hostDirectives: [LogDirective]`, sehingga klik tautan otomatis mencatat elemen ke konsol sekaligus meminta konfirmasi sebelum membuka URL eksternal.
3. **Autentikasi & Signal State (`AuthComponent` → `AuthService`)**:
   - User mengisi form login (`admin@example.com / admin` atau `user@example.com / user`) untuk mengubah signal `activePermission` di `AuthService`.
4. **Structural Directive (`AuthDirective`)**:
   - `*appAuth="'admin'"`, `*appAuth="'user'"`, dan `*appAuth="'guest'"` memantau `activePermission()` di dalam `effect()`.
   - Saat permission cocok, `ViewContainerRef` merender `TemplateRef`; jika tidak cocok, view dibersihkan dari DOM.
