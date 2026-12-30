import { Component, computed, inject, input } from '@angular/core';
import { TASK_STATUS_OPTIONS, Task, TaskStatus } from '@/models';
import { TasksService } from '@/services';

/**
 * Displays a single task and updates its status using root and element-injected dependencies.
 */
@Component({
  selector: 'app-task-item',
  templateUrl: './task-item.html',
})
export class TaskItemComponent {
  private readonly tasksService = inject(TasksService);

  /**
   * Status options resolved from the parent TasksListComponent Element Injector.
   */
  readonly taskStatusOptions = inject(TASK_STATUS_OPTIONS);

  /**
   * Required Signal input receiving the task to display.
   */
  readonly task = input.required<Task>();

  /**
   * Human-readable label derived from the task's current status.
   */
  readonly statusLabel = computed(() => {
    const matchedOption = this.taskStatusOptions.find(
      (option) => option.taskStatus === this.task().status
    );
    return matchedOption ? matchedOption.text : this.task().status;
  });

  /**
   * Maps the selected dropdown value to a TaskStatus and persists it via TasksService.
   */
  onChangeTaskStatus(taskId: string, selectedStatusValue: string): void {
    const matchedOption = this.taskStatusOptions.find(
      (option) => option.value === selectedStatusValue
    );
    const nextStatus: TaskStatus = matchedOption ? matchedOption.taskStatus : 'OPEN';
    this.tasksService.updateTaskStatus(taskId, nextStatus);
  }
}
