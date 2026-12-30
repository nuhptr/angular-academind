import { DatePipe } from '@angular/common';
import { Component, inject, input } from '@angular/core';

import { Task } from '../../models/task';
import { TasksService } from '../../services/tasks';
import { CardComponent } from '../shared/card/card';

/**
 * Renders a single user task card with formatted due date and a completion
 * action that removes the task via TasksService.
 */
@Component({
  selector: 'app-task',
  imports: [CardComponent, DatePipe],
  templateUrl: './task.html',
})
export class TaskComponent {
  readonly task = input.required<Task>();

  private readonly tasksService = inject(TasksService);

  /**
   * Marks the current task as completed by removing it from the user's task list.
   */
  onCompleteTask(): void {
    this.tasksService.removeTask(this.task().id);
  }
}
