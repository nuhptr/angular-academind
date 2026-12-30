import { Component, input } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

/**
 * Parent route shell for /users/:userId that receives resolved userName and hosts child routes.
 */
@Component({
  selector: 'app-user-tasks',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './user-tasks.html',
})
export class UserTasksComponent {
  /**
   * Dynamic route parameter bound via withComponentInputBinding().
   */
  readonly userId = input.required<string>();

  /**
   * Resolved display name provided by resolveUserName before activation.
   */
  readonly userName = input.required<string>();
}
