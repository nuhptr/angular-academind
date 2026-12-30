import {
  type ApplicationConfig,
  provideZonelessChangeDetection,
} from '@angular/core';

/**
 * Application-level configuration enabling zoneless change detection.
 */
export const appConfig: ApplicationConfig = {
  providers: [provideZonelessChangeDetection()],
};
