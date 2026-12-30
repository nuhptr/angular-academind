import { Component, signal } from '@angular/core';
import { SPECIAL_OFFER } from '@/data';

/**
 * Heavy promotional banner deferred until it enters the viewport and prefetched on idle.
 */
@Component({
  selector: 'app-heavy-offer',
  templateUrl: './heavy-offer.html',
})
export class HeavyOfferComponent {
  /**
   * Static offer content rendered once the deferred chunk finishes loading.
   */
  readonly offer = SPECIAL_OFFER;

  /**
   * Tracks whether the user claimed the demo offer inside the deferred view.
   */
  readonly claimed = signal(false);

  /**
   * Marks the promotional offer as claimed.
   */
  claimOffer(): void {
    this.claimed.set(true);
  }
}
