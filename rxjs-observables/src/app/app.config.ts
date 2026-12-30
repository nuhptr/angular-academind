import {
  ApplicationConfig,
  provideZonelessChangeDetection,
} from '@angular/core';

/**
 * Root application configuration enabling zoneless change detection.
 */
export const appConfig: ApplicationConfig = {
  providers: [provideZonelessChangeDetection()],
};
