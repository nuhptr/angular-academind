import { Injectable, signal } from '@angular/core';
import { DUMMY_TASKS } from '@/data';
import type { NewTaskData, Task } from '@/models';

/**
 * Application service managing reactive task state with Angular Signals.
 * Shared across NgModule components via root Dependency Injection.
 */
@Injectable({ providedIn: 'root' })
export class TasksService {
  private readonly tasksSignal = signal<Task[]>([...DUMMY_TASKS]);

  /**
   * Returns all tasks currently assigned to the specified user.
   */
  getUserTasks(userId: string): Task[] {
    return this.tasksSignal().filter((task) => task.userId === userId);
  }

  /**
   * Prepends a newly created task for the target user into reactive state.
   */
  addTask(taskData: NewTaskData, userId: string): void {
    const createdTask: Task = {
      id: new Date().getTime().toString(),
      userId,
      title: taskData.title,
      summary: taskData.summary,
      dueDate: taskData.date,
    };

    this.tasksSignal.update((currentTasks) => [createdTask, ...currentTasks]);
  }

  /**
   * Removes a completed task from reactive state by its identifier.
   */
  removeTask(taskId: string): void {
    this.tasksSignal.update((currentTasks) =>
      currentTasks.filter((task) => task.id !== taskId)
    );
  }
}
