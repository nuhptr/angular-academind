import { Component } from '@angular/core';

import { DUMMY_TRAFFIC } from '@/data';
import type { TrafficPoint } from '@/models';

/**
 * Renders a proportional vertical bar chart from static weekly traffic metrics.
 */
@Component({
  selector: 'app-traffic',
  templateUrl: './traffic.html',
})
export class TrafficComponent {
  /**
   * Read-only traffic series displayed as chart columns.
   */
  readonly trafficPoints: readonly TrafficPoint[] = DUMMY_TRAFFIC;

  /**
   * Peak value used to normalize bar heights to percentage values.
   */
  readonly maxTraffic = Math.max(
    ...this.trafficPoints.map((point) => point.value),
  );

  /**
   * Computes the CSS height percentage for a given traffic data point.
   */
  getBarHeight(point: TrafficPoint): string {
    return `${Math.round((point.value / this.maxTraffic) * 100)}%`;
  }
}
