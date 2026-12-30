import { Component, inject, input } from '@angular/core';
import type { Task } from '@/models';
import { TasksService } from '@/services';

/**
 * Displays a single task card with formatted due date and a completion action.
 */
@Component({
  selector: 'app-task',
  standalone: false,
  templateUrl: './task.html',
})
export class TaskComponent {
  private readonly tasksService = inject(TasksService);

  /** Task entity rendered inside the card. */
  readonly task = input.required<Task>();

  /**
   * Marks the current task as completed and removes it via `TasksService`.
   */
  onCompleteTask(): void {
    this.tasksService.removeTask(this.task().id);
  }
}
