import { Component, input, output } from '@angular/core';
import type { Place } from '@/models';

/**
 * Reusable presentational grid that renders a list of places
 * and emits the selected place when a card is clicked.
 */
@Component({
  selector: 'app-places-list',
  standalone: true,
  templateUrl: './places-list.html',
})
export class PlacesListComponent {
  readonly places = input.required<Place[]>();
  readonly actionLabel = input.required<string>();
  readonly selectPlace = output<Place>();

  /**
   * Emits the clicked place to the parent container component.
   */
  onSelectPlace(place: Place): void {
    this.selectPlace.emit(place);
  }
}
