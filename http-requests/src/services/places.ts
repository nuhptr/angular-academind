import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Observable, catchError, map, tap, throwError } from 'rxjs';
import type { Place, PlacesResponse } from '@/models';
import { ErrorService } from './error';

/**
 * Handles HTTP data fetching and optimistic state mutations for available
 * and user-selected places, rolling back state on server failure.
 */
@Injectable({ providedIn: 'root' })
export class PlacesService {
  private readonly httpClient = inject(HttpClient);
  private readonly errorService = inject(ErrorService);
  private readonly userPlacesState = signal<Place[]>([]);

  readonly loadedUserPlaces = this.userPlacesState.asReadonly();

  /**
   * Loads the catalog of available places via HTTP GET.
   */
  loadAvailablePlaces(): Observable<Place[]> {
    return this.fetchPlaces('/api/places', 'Gagal memuat daftar destinasi.');
  }

  /**
   * Loads the user's saved places via HTTP GET and syncs the local signal state.
   */
  loadUserPlaces(): Observable<Place[]> {
    return this.fetchPlaces('/api/user-places', 'Gagal memuat destinasi favorit.').pipe(
      tap((places) => this.userPlacesState.set(places)),
    );
  }

  /**
   * Optimistically adds a place to the user's list and sends an HTTP PUT request,
   * rolling back to the previous snapshot if the request fails.
   */
  addPlaceToUserPlaces(selectedPlace: Place): Observable<PlacesResponse> {
    const previousPlaces = this.userPlacesState();
    const alreadyExists = previousPlaces.some(
      (existingPlace) => existingPlace.id === selectedPlace.id,
    );

    if (!alreadyExists) {
      this.userPlacesState.set([...previousPlaces, selectedPlace]);
    }

    return this.httpClient
      .put<PlacesResponse>('/api/user-places', { placeId: selectedPlace.id })
      .pipe(
        catchError(() => {
          this.userPlacesState.set(previousPlaces);
          this.errorService.showError(
            `Gagal menyimpan "${selectedPlace.title}". Perubahan telah di-rollback.`,
          );
          return throwError(
            () => new Error('Failed to store selected place.'),
          );
        }),
      );
  }

  /**
   * Optimistically removes a place from the user's list and sends an HTTP DELETE request,
   * rolling back to the previous snapshot if the request fails.
   */
  removeUserPlace(targetPlace: Place): Observable<PlacesResponse> {
    const previousPlaces = this.userPlacesState();
    this.userPlacesState.set(
      previousPlaces.filter((existingPlace) => existingPlace.id !== targetPlace.id),
    );

    return this.httpClient
      .delete<PlacesResponse>(`/api/user-places/${targetPlace.id}`)
      .pipe(
        catchError(() => {
          this.userPlacesState.set(previousPlaces);
          this.errorService.showError(
            `Gagal menghapus "${targetPlace.title}". Perubahan telah di-rollback.`,
          );
          return throwError(() => new Error('Failed to remove selected place.'));
        }),
      );
  }

  private fetchPlaces(url: string, errorMessage: string): Observable<Place[]> {
    return this.httpClient.get<PlacesResponse>(url).pipe(
      map((responseBody) => responseBody.places),
      catchError(() => throwError(() => new Error(errorMessage))),
    );
  }
}
