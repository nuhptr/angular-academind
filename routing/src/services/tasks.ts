import { Injectable, signal } from '@angular/core';
import { DUMMY_TASKS, DUMMY_USERS } from '@/data';
import type { NewTaskInput, Task, TaskSortOrder, User } from '@/models';

/**
 * Manages task and user state with Angular Signals for route resolvers and views.
 */
@Injectable({ providedIn: 'root' })
export class TasksService {
  private readonly tasksSignal = signal<Task[]>([...DUMMY_TASKS]);
  private readonly usersList: readonly User[] = DUMMY_USERS;

  /**
   * Read-only reactive snapshot of all tasks in the workspace.
   */
  readonly allTasks = this.tasksSignal.asReadonly();

  /**
   * Returns all available team members for sidebar route navigation.
   */
  getUsers(): readonly User[] {
    return this.usersList;
  }

  /**
   * Finds a user by route parameter identifier, returning undefined if absent.
   */
  findUserById(userId: string): User | undefined {
    return this.usersList.find((user) => user.id === userId);
  }

  /**
   * Returns tasks for a specific user sorted by dueDate or id according to order.
   */
  getUserTasks(userId: string, sortOrder: TaskSortOrder = 'desc'): Task[] {
    const filteredTasks = this.tasksSignal().filter((task) => task.userId === userId);
    return [...filteredTasks].sort((firstTask, secondTask) => {
      if (sortOrder === 'asc') {
        return firstTask.id.localeCompare(secondTask.id);
      }
      return secondTask.id.localeCompare(firstTask.id);
    });
  }

  /**
   * Appends a newly created task for the specified user to reactive state.
   */
  addTask(taskInput: NewTaskInput, userId: string): void {
    const createdTask: Task = {
      id: `task-${Date.now()}`,
      userId,
      title: taskInput.title.trim(),
      summary: taskInput.summary.trim(),
      dueDate: taskInput.dueDate,
    };
    this.tasksSignal.update((previousTasks) => [createdTask, ...previousTasks]);
  }

  /**
   * Removes a completed task by its identifier from reactive state.
   */
  removeTask(taskId: string): void {
    this.tasksSignal.update((previousTasks) =>
      previousTasks.filter((task) => task.id !== taskId),
    );
  }
}
