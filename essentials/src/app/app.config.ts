import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZonelessChangeDetection,
} from '@angular/core';

import { LocalStorageTaskStorage } from '@/data';
import { TASK_STORAGE_TOKEN } from '@/models';

/**
 * Root Angular application configuration wiring zoneless change detection
 * and the localStorage task persistence adapter.
 */
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    { provide: TASK_STORAGE_TOKEN, useExisting: LocalStorageTaskStorage },
  ],
};
