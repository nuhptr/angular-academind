import { Injectable, signal } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

/**
 * State service exposing messages through both a Signal and an RxJS BehaviorSubject
 * to compare Signal reactivity against AsyncPipe under OnPush and zoneless mode.
 */
@Injectable({
  providedIn: 'root',
})
export class MessagesService {
  private readonly initialMessages: readonly string[] = [
    'Signals notify Angular precisely which views need re-rendering.',
    'AsyncPipe marks OnPush views dirty whenever an Observable emits.',
  ];

  private readonly messagesState = signal<readonly string[]>(this.initialMessages);
  private readonly messagesSubject = new BehaviorSubject<readonly string[]>(this.initialMessages);

  /**
   * Read-only Signal emitting the current list of messages.
   */
  readonly messagesSignal = this.messagesState.asReadonly();

  /**
   * Observable stream emitting the current list of messages for AsyncPipe consumers.
   */
  readonly messages$ = this.messagesSubject.asObservable();

  /**
   * Appends a new message to both the Signal state and the BehaviorSubject stream.
   */
  addMessage(messageText: string): void {
    const trimmedMessage = messageText.trim();
    if (!trimmedMessage) {
      return;
    }

    const updatedMessages = [...this.messagesState(), trimmedMessage];
    this.messagesState.set(updatedMessages);
    this.messagesSubject.next(updatedMessages);
  }
}
