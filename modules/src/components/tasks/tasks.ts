import { Component, computed, inject, input, signal } from '@angular/core';
import { TasksService } from '@/services';

/**
 * Feature container displaying the active user's tasks and the add-task modal.
 * Exported by `TasksModule` so `AppModule` can embed `<app-tasks>`.
 */
@Component({
  selector: 'app-tasks',
  standalone: false,
  templateUrl: './tasks.html',
})
export class TasksComponent {
  private readonly tasksService = inject(TasksService);

  /** Identifier of the currently selected user. */
  readonly userId = input.required<string>();
  /** Display name of the currently selected user. */
  readonly name = input.required<string>();

  /** Controls visibility of the `<app-new-task>` modal dialog. */
  readonly isAddingTask = signal(false);

  /** Computed list of tasks filtered for the currently selected user. */
  readonly selectedUserTasks = computed(() =>
    this.tasksService.getUserTasks(this.userId())
  );

  /**
   * Opens the new-task creation modal.
   */
  onStartAddTask(): void {
    this.isAddingTask.set(true);
  }

  /**
   * Closes the new-task creation modal.
   */
  onCloseAddTask(): void {
    this.isAddingTask.set(false);
  }
}
