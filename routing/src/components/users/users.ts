import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TasksService } from '@/services';

/**
 * Renders the sidebar list of users with active route highlighting via RouterLinkActive.
 */
@Component({
  selector: 'app-users',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './users.html',
})
export class UsersComponent {
  private readonly tasksService = inject(TasksService);

  /**
   * Read-only team member list used to generate dynamic /users/:userId links.
   */
  readonly users = this.tasksService.getUsers();
}
