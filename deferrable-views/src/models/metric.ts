/**
 * Represents a bundle or runtime performance metric shown in the lazy Analytics view.
 */
export interface PerformanceMetric {
  readonly id: string;
  readonly label: string;
  readonly value: string;
  readonly detail: string;
}

/**
 * Represents a promotional offer rendered inside the viewport-deferred HeavyOfferComponent.
 */
export interface OfferHighlight {
  readonly badge: string;
  readonly headline: string;
  readonly description: string;
  readonly savingsLabel: string;
}

/**
 * Represents a lazy-loaded feature report entry under the loadChildren route.
 */
export interface ReportSummary {
  readonly id: string;
  readonly title: string;
  readonly chunkName: string;
  readonly status: string;
}
