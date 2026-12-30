import { Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import type { Place } from '@/models';
import { PlacesService } from '@/services';
import { PlacesListComponent } from '../places-list/places-list';

/**
 * Container component that fetches available places on initialization
 * and delegates selection mutations to PlacesService.
 */
@Component({
  selector: 'app-available-places',
  standalone: true,
  imports: [PlacesListComponent],
  templateUrl: './available-places.html',
})
export class AvailablePlacesComponent implements OnInit {
  private readonly placesService = inject(PlacesService);
  private readonly destroyRef = inject(DestroyRef);

  readonly places = signal<Place[]>([]);
  readonly isFetching = signal<boolean>(false);
  readonly errorMessage = signal<string>('');

  /**
   * Loads available places from the HTTP endpoint and cleans up the subscription on destroy.
   */
  ngOnInit(): void {
    this.isFetching.set(true);

    const loadSubscription = this.placesService.loadAvailablePlaces().subscribe({
      next: (loadedPlaces) => {
        this.places.set(loadedPlaces);
      },
      error: (loadError: Error) => {
        this.errorMessage.set(loadError.message);
        this.isFetching.set(false);
      },
      complete: () => {
        this.isFetching.set(false);
      },
    });

    this.destroyRef.onDestroy(() => {
      loadSubscription.unsubscribe();
    });
  }

  /**
   * Sends a PUT request via PlacesService to add the chosen place optimistically.
   */
  onSelectPlace(selectedPlace: Place): void {
    const updateSubscription = this.placesService
      .addPlaceToUserPlaces(selectedPlace)
      .subscribe({
        error: () => {
          // Handled globally by ErrorService with state rollback inside PlacesService.
        },
      });

    this.destroyRef.onDestroy(() => {
      updateSubscription.unsubscribe();
    });
  }
}
