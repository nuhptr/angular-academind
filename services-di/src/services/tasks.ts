import { Injectable, inject, signal } from '@angular/core';
import { INITIAL_TASKS } from '@/data';
import { Task, TaskStatus } from '@/models';
import { LoggingService } from './logging';

/**
 * Root-level state service managing tasks and demonstrating service-into-service DI.
 */
@Injectable({
  providedIn: 'root',
})
export class TasksService {
  private readonly loggingService = inject(LoggingService);
  private readonly taskList = signal<readonly Task[]>(INITIAL_TASKS);

  /**
   * Read-only Signal exposing the current list of tasks.
   */
  readonly allTasks = this.taskList.asReadonly();

  /**
   * Creates a new OPEN task and logs the action through LoggingService.
   */
  addTask(taskData: { readonly title: string; readonly description: string }): void {
    const newTask: Task = {
      id: `task-${Date.now()}`,
      title: taskData.title,
      description: taskData.description,
      status: 'OPEN',
    };

    this.taskList.update((existingTasks) => [newTask, ...existingTasks]);
    this.loggingService.log(`ADDED TASK: "${newTask.title}"`);
  }

  /**
   * Updates the status of an existing task by identifier and logs the transition.
   */
  updateTaskStatus(taskId: string, newStatus: TaskStatus): void {
    const targetTask = this.taskList().find((task) => task.id === taskId);

    this.taskList.update((existingTasks) =>
      existingTasks.map((task) =>
        task.id === taskId ? { ...task, status: newStatus } : task
      )
    );

    const taskLabel = targetTask ? targetTask.title : taskId;
    this.loggingService.log(`STATUS CHANGED: "${taskLabel}" -> ${newStatus}`);
  }
}
