# Alur Kerja — Angular Forms Lab (Section 13)

Diagram di bawah membandingkan alur **Template-Driven Forms** dan **Reactive Forms** beserta pipeline validator sinkron, asinkron, dan lintas-field (*cross-field*).

![Alur Flow](./flow.png)

## Ringkasan Alur

1. **Tab Switcher di `app-root`** memakai Angular Signal (`activeTab`) sehingga learner bisa berpindah antara ketiga form tanpa reload halaman.
2. **Template-Driven Login** mendaftarkan kontrol langsung di HTML melalui `ngModel`, mengambil referensi `NgForm` lewat `viewChild`, lalu menyimpan draft email secara *debounced* ke `localStorage` via `FormDraftService` dan `DRAFT_STORAGE_TOKEN`.
3. **Reactive Login** mendefinisikan struktur `FormGroup` & `FormControl` di TypeScript, menjalankan validator sinkron (`mustContainQuestionMark`) terlebih dahulu, lalu validator asinkron (`emailIsUnique`) sebelum menampilkan pesan error berbasis `touched` & `dirty`.
4. **Reactive Signup** mengelompokkan `password` dan `confirmPassword` ke nested `FormGroup` dengan validator lintas-field `equalValues`, memetakan daftar checkbox ke `FormArray`, serta menyediakan aksi `Reset` dan `Submit`.
