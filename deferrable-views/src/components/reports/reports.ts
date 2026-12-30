import { Component } from '@angular/core';
import { REPORT_SUMMARIES } from '@/data';

/**
 * Feature view loaded lazily via loadChildren from reports.routes.ts.
 */
@Component({
  selector: 'app-reports',
  templateUrl: './reports.html',
})
export class ReportsComponent {
  /**
   * Lazy-loading summary items illustrating route and template code splitting.
   */
  readonly summaries = REPORT_SUMMARIES;
}
