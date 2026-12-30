import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { MessagesService } from '@/services';

/**
 * OnPush list component rendering messages via AsyncPipe alongside a Signal-derived count.
 */
@Component({
  selector: 'app-messages-list',
  imports: [AsyncPipe],
  templateUrl: './messages-list.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MessagesListComponent {
  private readonly messagesService = inject(MessagesService);

  /**
   * Observable stream consumed via AsyncPipe in the template.
   */
  readonly messages$ = this.messagesService.messages$;

  /**
   * Computed Signal counting messages directly from MessagesService.messagesSignal.
   */
  readonly signalMessageCount = computed(() => this.messagesService.messagesSignal().length);

  /**
   * Debug getter logging when MessagesListComponent is checked by Angular.
   */
  get debugOutput(): string {
    console.log('[MessagesListComponent] Template evaluated');
    return 'MessagesListComponent (OnPush + AsyncPipe & Signal)';
  }
}
