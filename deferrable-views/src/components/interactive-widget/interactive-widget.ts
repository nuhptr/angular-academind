import { Component, computed, signal } from '@angular/core';

/**
 * Interactive simulation widget deferred until the user clicks its trigger button.
 */
@Component({
  selector: 'app-interactive-widget',
  templateUrl: './interactive-widget.html',
})
export class InteractiveWidgetComponent {
  /**
   * Number of lazy chunks simulated by the interactive slider/buttons.
   */
  readonly deferredChunksCount = signal(3);

  /**
   * Estimated kilobytes saved from the initial JavaScript bundle.
   */
  readonly estimatedSavingsKb = computed(() => this.deferredChunksCount() * 48);

  /**
   * Increments the simulated deferred chunk count.
   */
  incrementChunks(): void {
    this.deferredChunksCount.update((previousCount) => previousCount + 1);
  }

  /**
   * Decrements the simulated deferred chunk count with a floor of one.
   */
  decrementChunks(): void {
    this.deferredChunksCount.update((previousCount) => Math.max(1, previousCount - 1));
  }
}
