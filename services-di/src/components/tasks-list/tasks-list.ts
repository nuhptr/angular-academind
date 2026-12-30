import { Component, computed, inject, signal } from '@angular/core';
import { taskStatusOptionsProvider } from '@/data';
import { TASK_STATUS_OPTIONS, TaskStatus } from '@/models';
import { TasksService } from '@/services';
import { TaskItemComponent } from '../task-item/task-item';

/**
 * Container component providing TASK_STATUS_OPTIONS via its Element Injector and filtering tasks.
 */
@Component({
  selector: 'app-tasks-list',
  imports: [TaskItemComponent],
  providers: [taskStatusOptionsProvider],
  templateUrl: './tasks-list.html',
})
export class TasksListComponent {
  private readonly tasksService = inject(TasksService);

  /**
   * Status options resolved from this component's own Element Injector provider.
   */
  readonly taskStatusOptions = inject(TASK_STATUS_OPTIONS);

  /**
   * Signal storing the active filter selection ('all' or a specific TaskStatus).
   */
  readonly selectedFilter = signal<'all' | TaskStatus>('all');

  /**
   * Computed Signal returning tasks matching the currently selected status filter.
   */
  readonly filteredTasks = computed(() => {
    const activeFilter = this.selectedFilter();
    const allTasks = this.tasksService.allTasks();

    if (activeFilter === 'all') {
      return allTasks;
    }

    return allTasks.filter((task) => task.status === activeFilter);
  });

  /**
   * Updates the active filter Signal when the user picks a different filter option.
   */
  onChangeTasksFilter(filterValue: string): void {
    if (filterValue === 'all') {
      this.selectedFilter.set('all');
      return;
    }

    const matchedOption = this.taskStatusOptions.find(
      (option) => option.value === filterValue
    );
    this.selectedFilter.set(matchedOption ? matchedOption.taskStatus : 'all');
  }
}
