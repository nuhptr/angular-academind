# Panduan Belajar — Section 13 (Angular Forms)

Gunakan tabel di bawah ini untuk memetakan setiap konsep pada Section 13 langsung ke file sumbernya.

| Topik | File untuk Dibaca | Fokus Utama |
| --- | --- | --- |
| Tab Switcher & Standalone Shell | `src/app/app.ts`, `src/app/app.html` | Penggunaan Signal `activeTab` dan `@switch` untuk membandingkan 3 jenis form secara berdampingan. |
| Template-Driven Form & `ngModel` | `src/components/template-login/template-login.html`, `src/components/template-login/template-login.ts` | Directive `ngModel`, template variable `#loginForm="ngForm"`, `viewChild<NgForm>`, serta validasi atribut HTML (`required`, `email`, `minlength`). |
| Draft Persistence & DIP | `src/models/forms.ts`, `src/data/local-draft-storage.ts`, `src/services/form-draft.ts` | Pemisahan port `DRAFT_STORAGE_TOKEN` dari implementasi `localStorage` dan penyimpanan draft berbasis `valueChanges.pipe(debounceTime(400))`. |
| Reactive Form & Control Model | `src/components/reactive-login/reactive-login.ts`, `src/components/reactive-login/reactive-login.html` | Pembuatan `FormGroup`/`FormControl` secara programatik di TypeScript, binding `[formGroup]` & `formControlName`, serta helper error `touched && dirty && invalid`. |
| Custom Sync, Async & Cross-Field Validators | `src/validators/custom-validators.ts` | Cara kerja `mustContainQuestionMark` (sync), `emailIsUnique` (async returning `Observable`), dan `equalValues` (validator pada level `FormGroup`). |
| Nested `FormGroup` & `FormArray` | `src/components/reactive-signup/reactive-signup.ts`, `src/components/reactive-signup/reactive-signup.html` | Pengelompokan `formGroupName="passwords"`, iterasi checkbox lewat `formArrayName="source"`, binding `<select>`, checkbox `requiredTrue`, dan `reset()`. |

## Tips Membaca Kode

1. **Bandingkan dua tab login dulu (`template-login` vs `reactive-login`)**: Perhatikan bagaimana validasi berpindah dari atribut HTML (`ngModel`) ke objek TypeScript (`FormGroup`) sehingga lebih mudah diuji dan diperluas.
2. **Uji edge case langsung di browser**: Coba ketik `test@example.com` di Reactive Login untuk melihat validator asinkron `emailIsUnique`, dan isi password tanpa tanda `?` untuk memicu `mustContainQuestionMark`.
