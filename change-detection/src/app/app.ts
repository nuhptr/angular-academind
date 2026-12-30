import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CounterComponent, MessagesComponent } from '@/components';

/**
 * Root OnPush shell composing CounterComponent and MessagesComponent in zoneless mode.
 */
@Component({
  selector: 'app-root',
  imports: [CounterComponent, MessagesComponent],
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {
  /**
   * Debug getter logging when the root component template is checked.
   */
  get debugOutput(): string {
    console.log('[AppComponent] Template evaluated');
    return 'AppComponent (OnPush + Zoneless)';
  }
}
