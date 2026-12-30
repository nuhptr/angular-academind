import {
  HttpErrorResponse,
  HttpInterceptorFn,
  HttpResponse,
} from '@angular/common/http';
import { inject } from '@angular/core';
import { delay, of, switchMap, throwError, timer } from 'rxjs';
import { INITIAL_PLACES } from '@/data';
import type { Place, PlacesResponse } from '@/models';
import { HttpSimulationService } from '@/services';

let storedUserPlaces: Place[] = [];

/**
 * Functional HTTP interceptor that emulates a backend REST API for `/api/places`
 * and `/api/user-places` with artificial latency and optional 500 error simulation.
 */
export const mockPlacesApiInterceptor: HttpInterceptorFn = (request, next) => {
  const simulationService = inject(HttpSimulationService);
  const { method, url } = request;

  if (!url.startsWith('/api/')) {
    return next(request);
  }

  if (simulationService.simulateError()) {
    return timer(250).pipe(
      switchMap(() =>
        throwError(
          () =>
            new HttpErrorResponse({
              status: 500,
              statusText: 'Simulated Server Error',
              url,
            }),
        ),
      ),
    );
  }

  if (method === 'GET' && url === '/api/places') {
    return createJsonResponse({ places: [...INITIAL_PLACES] });
  }

  if (method === 'GET' && url === '/api/user-places') {
    return createJsonResponse({ places: [...storedUserPlaces] });
  }

  if (method === 'PUT' && url === '/api/user-places') {
    const requestBody = request.body as { placeId?: string } | null;
    const matchedPlace = INITIAL_PLACES.find(
      (place) => place.id === requestBody?.placeId,
    );

    if (
      matchedPlace &&
      !storedUserPlaces.some((savedPlace) => savedPlace.id === matchedPlace.id)
    ) {
      storedUserPlaces = [...storedUserPlaces, matchedPlace];
    }

    return createJsonResponse({ places: [...storedUserPlaces] });
  }

  if (method === 'DELETE' && url.startsWith('/api/user-places/')) {
    const placeId = url.replace('/api/user-places/', '');
    storedUserPlaces = storedUserPlaces.filter(
      (savedPlace) => savedPlace.id !== placeId,
    );
    return createJsonResponse({ places: [...storedUserPlaces] });
  }

  return next(request);
};

function createJsonResponse(body: PlacesResponse) {
  return of(new HttpResponse<PlacesResponse>({ status: 200, body })).pipe(
    delay(250),
  );
}
