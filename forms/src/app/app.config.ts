import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZonelessChangeDetection,
} from '@angular/core';

import { LocalDraftStorage } from '@/data';
import { DRAFT_STORAGE_TOKEN } from '@/models';

/**
 * Root Angular application configuration enabling zoneless change detection
 * and binding DRAFT_STORAGE_TOKEN to the localStorage adapter.
 */
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    { provide: DRAFT_STORAGE_TOKEN, useExisting: LocalDraftStorage },
  ],
};
