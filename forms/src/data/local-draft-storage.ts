import { Injectable } from '@angular/core';

import type { DraftStoragePort } from '@/models';

const LOGIN_DRAFT_STORAGE_KEY = 'saved-login-form';

/**
 * Browser localStorage adapter implementing DraftStoragePort for template-driven form drafts.
 */
@Injectable({ providedIn: 'root' })
export class LocalDraftStorage implements DraftStoragePort {
  /** Reads the saved draft email JSON from localStorage with safe fallback handling. */
  loadDraftEmail(): string {
    try {
      const storedValue = window.localStorage.getItem(LOGIN_DRAFT_STORAGE_KEY);
      if (!storedValue) {
        return '';
      }
      const parsedDraft = JSON.parse(storedValue) as { email?: string };
      return typeof parsedDraft.email === 'string' ? parsedDraft.email : '';
    } catch {
      return '';
    }
  }

  /** Serializes and stores the draft email inside localStorage. */
  saveDraftEmail(email: string): void {
    try {
      window.localStorage.setItem(LOGIN_DRAFT_STORAGE_KEY, JSON.stringify({ email }));
    } catch {
      // Ignore storage quota or private-mode access errors in the learning lab.
    }
  }

  /** Clears the saved login draft entry from localStorage. */
  clearDraftEmail(): void {
    try {
      window.localStorage.removeItem(LOGIN_DRAFT_STORAGE_KEY);
    } catch {
      // Ignore storage access errors.
    }
  }
}
