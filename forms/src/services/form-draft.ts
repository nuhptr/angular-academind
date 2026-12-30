import { Injectable, inject, signal } from '@angular/core';

import { DRAFT_STORAGE_TOKEN } from '@/models';

/**
 * Coordinates reading and persisting login form email drafts via the injected storage port.
 */
@Injectable({ providedIn: 'root' })
export class FormDraftService {
  private readonly storage = inject(DRAFT_STORAGE_TOKEN);
  private readonly savedEmailState = signal<string>(this.storage.loadDraftEmail());

  /** Readonly signal exposing the most recently persisted draft email. */
  readonly savedEmail = this.savedEmailState.asReadonly();

  /** Saves the latest draft email to storage and updates the reactive signal. */
  saveDraftEmail(email: string): void {
    const trimmedEmail = email.trim();
    this.storage.saveDraftEmail(trimmedEmail);
    this.savedEmailState.set(trimmedEmail);
  }

  /** Clears the stored draft email and resets the reactive signal. */
  clearDraftEmail(): void {
    this.storage.clearDraftEmail();
    this.savedEmailState.set('');
  }
}
