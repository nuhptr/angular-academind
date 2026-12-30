# Alur Change Detection & Zoneless (Section 10)

![Alur Flow](./flow.png)

## Ringkasan Alur

1. **Zoneless Bootstrap**: `app.config.ts` mengaktifkan `provideZonelessChangeDetection()`, sehingga Angular tidak lagi bergantung pada monkey-patching Zone.js untuk menjadwalkan pengecekan tampilan.
2. **Isolasi Subtree dengan OnPush**: Seluruh komponen memakai `ChangeDetectionStrategy.OnPush`. Saat tombol `+` atau `-` di `app-counter` diklik, hanya `app-counter` yang diperbarui — `app-info-message` dan cabang `app-messages` tidak ikut dicek ulang.
3. **Trigger Lokal di Leaf Component**: Mengklik tombol di `app-info-message` memicu DOM event lokal, sehingga `debugOutput` pada `app-info-message` bertambah tanpa memicu evaluasi ulang cabang `app-messages`.
4. **Perbandingan Signal vs RxJS AsyncPipe**: `MessagesService` memperbarui `messagesSignal` dan `messages$` (`BehaviorSubject`) secara bersamaan. Di `app-messages-list`, `AsyncPipe` memanggil `markForCheck()` saat Observable emit, sedangkan `signalMessageCount` langsung memberi tahu Angular lewat reaktivitas Signal.
