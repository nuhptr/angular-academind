import { Component, computed, signal } from '@angular/core';
import { DUMMY_USERS } from '@/data';

/**
 * Root application component bootstrapped by `AppModule`.
 * Coordinates user selection and delegates task rendering to `<app-tasks>`.
 */
@Component({
  selector: 'app-root',
  standalone: false,
  templateUrl: './app.html',
})
export class App {
  /** Immutable list of users shown in the left navigation rail. */
  readonly users = DUMMY_USERS;
  /** Signal storing the currently active user identifier. */
  readonly selectedUserId = signal<string | undefined>(undefined);

  /** Computed user record matching `selectedUserId`. */
  readonly selectedUser = computed(() =>
    this.users.find((user) => user.id === this.selectedUserId())
  );

  /**
   * Updates the active user when a sidebar user item emits a selection event.
   */
  onSelectUser(userId: string): void {
    this.selectedUserId.set(userId);
  }
}
