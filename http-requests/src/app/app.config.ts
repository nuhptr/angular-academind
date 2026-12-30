import { provideHttpClient, withInterceptors } from '@angular/common/http';
import {
  ApplicationConfig,
  provideZonelessChangeDetection,
} from '@angular/core';
import { loggingInterceptor, mockPlacesApiInterceptor } from '@/interceptors';

/**
 * Root application configuration registering zoneless change detection
 * and HttpClient with functional logging and mock REST API interceptors.
 */
export const appConfig: ApplicationConfig = {
  providers: [
    provideZonelessChangeDetection(),
    provideHttpClient(
      withInterceptors([loggingInterceptor, mockPlacesApiInterceptor]),
    ),
  ],
};
