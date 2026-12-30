import { Component } from '@angular/core';

import {
  DashboardItemComponent,
  HeaderComponent,
  ServerStatusComponent,
  TicketsComponent,
  TrafficComponent,
} from '@/components';
import type { DashboardImage } from '@/models';

/**
 * Root dashboard shell composing header navigation and projected widget cards.
 */
@Component({
  selector: 'app-root',
  imports: [
    DashboardItemComponent,
    HeaderComponent,
    ServerStatusComponent,
    TicketsComponent,
    TrafficComponent,
  ],
  templateUrl: './app.html',
})
export class App {
  /**
   * Widget badge metadata for the server status monitor card.
   */
  readonly statusImage: DashboardImage = {
    symbol: '●',
    alt: 'Server health indicator',
  };

  /**
   * Widget badge metadata for the weekly traffic chart card.
   */
  readonly trafficImage: DashboardImage = {
    symbol: '▲',
    alt: 'Network traffic chart icon',
  };

  /**
   * Widget badge metadata for the support tickets card.
   */
  readonly ticketsImage: DashboardImage = {
    symbol: '✦',
    alt: 'Support tickets list icon',
  };
}
