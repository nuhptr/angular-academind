import { Component } from '@angular/core';
import { ANALYTICS_METRICS } from '@/data';

/**
 * Route-level lazy component loaded on demand via loadComponent in app.routes.ts.
 */
@Component({
  selector: 'app-analytics',
  templateUrl: './analytics.html',
})
export class AnalyticsComponent {
  /**
   * Performance telemetry cards explaining code-splitting gains.
   */
  readonly metrics = ANALYTICS_METRICS;
}
