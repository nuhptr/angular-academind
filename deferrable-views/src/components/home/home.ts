import { Component } from '@angular/core';
import { HeavyOfferComponent } from '../heavy-offer/heavy-offer';
import { InteractiveWidgetComponent } from '../interactive-widget/interactive-widget';

/**
 * Landing page showcasing template-level @defer triggers, placeholders, loading, and prefetch.
 */
@Component({
  selector: 'app-home',
  imports: [HeavyOfferComponent, InteractiveWidgetComponent],
  templateUrl: './home.html',
})
export class HomeComponent {}
