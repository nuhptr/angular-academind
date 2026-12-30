# Panduan Belajar — Section 10: Change Detection & Zoneless

| Topik | File untuk Dibaca | Fokus Utama |
| --- | --- | --- |
| Zoneless Change Detection | `src/app/app.config.ts` | Mengaktifkan `provideZonelessChangeDetection()` agar Angular menjadwalkan render dari Signal, DOM event, dan `AsyncPipe`. |
| `OnPush` + Debug Getter | `src/components/info-message/info-message.ts` | Menggunakan `ChangeDetectionStrategy.OnPush` dan getter `debugOutput` untuk memantau kapan template benar-benar dievaluasi. |
| Local Signal State | `src/components/counter/counter.ts` | Membandingkan update `count = signal(0)` di parent tanpa memicu re-evaluation pada child `app-info-message`. |
| Signal vs RxJS `BehaviorSubject` | `src/services/messages.ts` | Menyediakan `messagesSignal` sekaligus `messages$` (`BehaviorSubject`) dari satu sumber aksi `addMessage()`. |
| `AsyncPipe` + `computed()` di `OnPush` | `src/components/messages-list/messages-list.ts`, `messages-list.html` | Melihat bagaimana `AsyncPipe` dan Signal sama-sama bekerja mulus di mode `OnPush` + Zoneless. |
| Komposisi Cabang Terisolasi | `src/app/app.ts`, `src/components/messages/messages.ts` | Memahami pemisahan pohon komponen menjadi dua cabang independen (`app-counter` dan `app-messages`). |

## Tips Membaca Kode

1. Buka DevTools Console saat menjalankan aplikasi, lalu klik tombol `+`/`-` pada Counter dan perhatikan bahwa log `[InfoMessageComponent]` serta `[MessagesListComponent]` tidak muncul.
2. Tambahkan pesan baru melalui `NewMessageComponent`, lalu bandingkan bagaimana `messages$ | async` dan `signalMessageCount()` keduanya memperbarui `MessagesListComponent` tanpa Zone.js.
