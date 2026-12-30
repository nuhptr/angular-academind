import { DatePipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { Task, TaskSortOrder } from '@/models';
import { TasksService } from '@/services';

/**
 * Displays a user's resolved tasks and toggles sort order via URL query parameters.
 */
@Component({
  selector: 'app-tasks',
  imports: [DatePipe, RouterLink],
  templateUrl: './tasks.html',
})
export class TasksComponent {
  private readonly tasksService = inject(TasksService);

  /**
   * Inherited parent route parameter enabled by paramsInheritanceStrategy: 'always'.
   */
  readonly userId = input.required<string>();

  /**
   * Preloaded sorted tasks injected by resolveUserTasks on params or queryParams changes.
   */
  readonly userTasks = input.required<Task[]>();

  /**
   * Optional query parameter (?order=asc|desc) bound automatically to component input.
   */
  readonly order = input<TaskSortOrder | undefined>();

  /**
   * Next sort direction used when the user clicks the sort toggle link.
   */
  readonly nextSortOrder = computed<TaskSortOrder>(() =>
    this.order() === 'asc' ? 'desc' : 'asc',
  );

  /**
   * Filters resolved tasks against live signal state so completions update immediately.
   */
  readonly visibleTasks = computed<Task[]>(() => {
    const activeIds = new Set(this.tasksService.allTasks().map((task) => task.id));
    return this.userTasks().filter((task) => activeIds.has(task.id));
  });

  /**
   * Marks a task as completed and removes it from TasksService state.
   */
  completeTask(taskId: string): void {
    this.tasksService.removeTask(taskId);
  }
}
