import { Injectable, signal } from '@angular/core';

/**
 * Manages application-wide HTTP error notifications displayed in the error modal.
 */
@Injectable({ providedIn: 'root' })
export class ErrorService {
  private readonly errorState = signal<string>('');

  readonly error = this.errorState.asReadonly();

  /**
   * Publishes an error message to trigger the global error modal.
   */
  showError(message: string): void {
    this.errorState.set(message);
  }

  /**
   * Clears the active error message and dismisses the global error modal.
   */
  clearError(): void {
    this.errorState.set('');
  }
}
