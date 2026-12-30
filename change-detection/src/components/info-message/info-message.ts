import { ChangeDetectionStrategy, Component } from '@angular/core';

/**
 * Leaf OnPush component with a debug getter that logs template evaluation cycles.
 */
@Component({
  selector: 'app-info-message',
  templateUrl: './info-message.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InfoMessageComponent {
  private renderCount = 0;

  /**
   * Debug getter invoked during template checks to visualize when Angular evaluates this view.
   */
  get debugOutput(): string {
    this.renderCount += 1;
    console.log(`[InfoMessageComponent] Template evaluated (#${this.renderCount})`);
    return `InfoMessage checks: ${this.renderCount}`;
  }

  /**
   * Handles local button clicks to show that DOM events inside an OnPush component trigger a check.
   */
  onLogActivity(): void {
    console.log('[InfoMessageComponent] Local click event triggered OnPush check.');
  }
}
