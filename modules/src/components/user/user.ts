import { Component, input, output } from '@angular/core';
import type { User } from '@/models';

/**
 * Sidebar item displaying a selectable user inside an `<app-card>` wrapper.
 */
@Component({
  selector: 'app-user',
  standalone: false,
  templateUrl: './user.html',
})
export class UserComponent {
  /** User record to display in the button. */
  readonly user = input.required<User>();
  /** Whether this user is currently active in the task workspace. */
  readonly selected = input.required<boolean>();
  /** Emits the selected user identifier when clicked. */
  readonly select = output<string>();

  /**
   * Notifies the parent component that this user has been selected.
   */
  onSelectUser(): void {
    this.select.emit(this.user().id);
  }
}
