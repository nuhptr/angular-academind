import { Component, computed, signal } from '@angular/core';

import { HeaderComponent } from '../components/header/header';
import { TasksComponent } from '../components/tasks/tasks';
import { UserComponent } from '../components/user/user';
import { DUMMY_USERS } from '../data/dummy-users';

/**
 * Root shell component that coordinates user selection and renders the
 * active user's task workspace.
 */
@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  imports: [HeaderComponent, UserComponent, TasksComponent],
})
export class App {
  readonly users = DUMMY_USERS;
  readonly selectedUserId = signal<string | undefined>(undefined);

  readonly selectedUser = computed(() =>
    this.users.find((user) => user.id === this.selectedUserId()),
  );

  /**
   * Updates the active user selection when a user item is clicked.
   */
  onSelectUser(userId: string): void {
    this.selectedUserId.set(userId);
  }
}
