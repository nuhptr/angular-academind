import { Component, computed, inject, input, signal } from '@angular/core';

import { TasksService } from '../../services/tasks';
import { NewTaskComponent } from '../new-task/new-task';
import { TaskComponent } from '../task/task';

/**
 * Displays the selected user's task panel, including the list of assigned tasks
 * and the modal trigger for creating new tasks.
 */
@Component({
  selector: 'app-tasks',
  imports: [TaskComponent, NewTaskComponent],
  templateUrl: './tasks.html',
})
export class TasksComponent {
  readonly userId = input.required<string>();
  readonly name = input.required<string>();

  readonly isAddingTask = signal(false);

  private readonly tasksService = inject(TasksService);

  readonly selectedUserTasks = computed(() => this.tasksService.getUserTasks(this.userId()));

  /**
   * Opens the new-task modal dialog for the currently selected user.
   */
  onStartAddTask(): void {
    this.isAddingTask.set(true);
  }

  /**
   * Closes the new-task modal dialog.
   */
  onCloseAddTask(): void {
    this.isAddingTask.set(false);
  }
}
