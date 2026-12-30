import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZonelessChangeDetection,
} from '@angular/core';
import { provideRouter } from '@angular/router';

import { LocalStorageTaskStorage } from '../data';
import { TASK_STORAGE_TOKEN } from '../models';
import { routes } from './app.routes';

/**
 * Root Angular application configuration wiring routing, zoneless change
 * detection, and the localStorage task persistence adapter.
 */
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes),
    { provide: TASK_STORAGE_TOKEN, useExisting: LocalStorageTaskStorage },
  ],
};
