import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZonelessChangeDetection,
} from '@angular/core';
import { provideRouter } from '@angular/router';

import { LocalStorageTaskStorage } from '../data/local-storage-task-storage';
import { TASK_STORAGE_TOKEN } from '../models/task-storage';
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
