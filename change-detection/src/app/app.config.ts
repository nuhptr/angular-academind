import { ApplicationConfig, provideZonelessChangeDetection } from '@angular/core';

/**
 * Root application configuration enabling zoneless change detection without Zone.js.
 */
export const appConfig: ApplicationConfig = {
  providers: [provideZonelessChangeDetection()],
};
