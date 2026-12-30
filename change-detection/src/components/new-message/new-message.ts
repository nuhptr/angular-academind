import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MessagesService } from '@/services';

/**
 * OnPush form component that appends messages to MessagesService.
 */
@Component({
  selector: 'app-new-message',
  imports: [FormsModule],
  templateUrl: './new-message.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NewMessageComponent {
  private readonly messagesService = inject(MessagesService);

  /**
   * Signal-backed input storing the draft message text.
   */
  readonly enteredText = signal('');

  /**
   * Debug getter logging when NewMessageComponent is evaluated by Angular.
   */
  get debugOutput(): string {
    console.log('[NewMessageComponent] Template evaluated');
    return 'NewMessageComponent (OnPush)';
  }

  /**
   * Submits the entered message to MessagesService and clears the input field.
   */
  onSubmit(): void {
    const trimmedText = this.enteredText().trim();
    if (!trimmedText) {
      return;
    }

    this.messagesService.addMessage(trimmedText);
    this.enteredText.set('');
  }
}
