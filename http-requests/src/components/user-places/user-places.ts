import { Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import type { Place } from '@/models';
import { PlacesService } from '@/services';
import { PlacesListComponent } from '../places-list/places-list';

/**
 * Container component displaying the user's saved favorite places
 * and supporting optimistic deletion via HTTP DELETE.
 */
@Component({
  selector: 'app-user-places',
  standalone: true,
  imports: [PlacesListComponent],
  templateUrl: './user-places.html',
})
export class UserPlacesComponent implements OnInit {
  private readonly placesService = inject(PlacesService);
  private readonly destroyRef = inject(DestroyRef);

  readonly places = this.placesService.loadedUserPlaces;
  readonly isFetching = signal<boolean>(false);
  readonly errorMessage = signal<string>('');

  /**
   * Fetches initial saved user places and registers DestroyRef cleanup.
   */
  ngOnInit(): void {
    this.isFetching.set(true);

    const loadSubscription = this.placesService.loadUserPlaces().subscribe({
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
   * Triggers optimistic removal and HTTP DELETE for the clicked favorite place.
   */
  onRemovePlace(targetPlace: Place): void {
    const deleteSubscription = this.placesService
      .removeUserPlace(targetPlace)
      .subscribe({
        error: () => {
          // Handled globally by ErrorService with state rollback inside PlacesService.
        },
      });

    this.destroyRef.onDestroy(() => {
      deleteSubscription.unsubscribe();
    });
  }
}
