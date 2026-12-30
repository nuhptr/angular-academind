import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { InfoMessageComponent } from '../info-message/info-message';

/**
 * OnPush counter component using a local Signal to drive fine-grained zoneless updates.
 */
@Component({
  selector: 'app-counter',
  imports: [InfoMessageComponent],
  templateUrl: './counter.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CounterComponent {
  /**
   * Reactive Signal storing the current counter value.
   */
  readonly count = signal(0);

  /**
   * Debug getter logging when CounterComponent's template is checked by Angular.
   */
  get debugOutput(): string {
    console.log('[CounterComponent] Template evaluated');
    return 'CounterComponent (OnPush + Signal)';
  }

  /**
   * Decrements the counter Signal by one.
   */
  onDecrement(): void {
    this.count.update((previousCount) => previousCount - 1);
  }

  /**
   * Increments the counter Signal by one.
   */
  onIncrement(): void {
    this.count.update((previousCount) => previousCount + 1);
  }
}
