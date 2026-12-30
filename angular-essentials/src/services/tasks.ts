import { inject, Injectable, signal } from '@angular/core';

import { DUMMY_TASKS } from '../data/dummy-tasks';
import { NewTaskData, Task } from '../models/task';
import { TASK_STORAGE_TOKEN } from '../models/task-storage';

/**
 * Manages user task state with Angular Signals and delegates persistence
 * to an injected TaskStoragePort implementation.
 */
@Injectable({ providedIn: 'root' })
export class TasksService {
  private readonly taskStorage = inject(TASK_STORAGE_TOKEN);
  private readonly tasksSignal = signal<Task[]>(this.loadInitialTasks());

  /**
   * Returns all tasks assigned to the specified user.
   */
  getUserTasks(userId: string): Task[] {
    return this.tasksSignal().filter((task) => task.userId === userId);
  }

  /**
   * Creates a new task at the top of the user's task list and persists the change.
   */
  addTask(taskData: NewTaskData, userId: string): void {
    const createdTask: Task = {
      id: new Date().getTime().toString(),
      userId,
      title: taskData.title,
      summary: taskData.summary,
      dueDate: taskData.dueDate,
    };

    this.tasksSignal.update((currentTasks) => [createdTask, ...currentTasks]);
    this.taskStorage.saveTasks(this.tasksSignal());
  }

  /**
   * Removes a completed task by its identifier and persists the updated list.
   */
  removeTask(taskId: string): void {
    this.tasksSignal.update((currentTasks) =>
      currentTasks.filter((task) => task.id !== taskId),
    );
    this.taskStorage.saveTasks(this.tasksSignal());
  }

  /**
   * Hydrates the initial task collection from storage or falls back to seed tasks.
   */
  private loadInitialTasks(): Task[] {
    const storedTasks = this.taskStorage.loadTasks();
    return storedTasks ?? [...DUMMY_TASKS];
  }
}
