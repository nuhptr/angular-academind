import { Component, input } from '@angular/core';

import type { DashboardImage } from '@/models';

/**
 * Dashboard widget card shell accepting header metadata as signal inputs
 * and projecting arbitrary widget markup into its body.
 */
@Component({
  selector: 'app-dashboard-item',
  templateUrl: './dashboard-item.html',
  host: {
    class: 'block',
  },
})
export class DashboardItemComponent {
  /**
   * Accessible icon metadata displayed next to the widget heading.
   */
  readonly image = input.required<DashboardImage>();

  /**
   * Heading title rendered in the widget header bar.
   */
  readonly title = input.required<string>();
}
