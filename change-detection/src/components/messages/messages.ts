import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MessagesListComponent } from '../messages-list/messages-list';
import { NewMessageComponent } from '../new-message/new-message';

/**
 * OnPush container component composing NewMessageComponent and MessagesListComponent.
 */
@Component({
  selector: 'app-messages',
  imports: [NewMessageComponent, MessagesListComponent],
  templateUrl: './messages.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MessagesComponent {
  /**
   * Debug getter logging when MessagesComponent is checked by Angular.
   */
  get debugOutput(): string {
    console.log('[MessagesComponent] Template evaluated');
    return 'MessagesComponent (OnPush)';
  }
}
