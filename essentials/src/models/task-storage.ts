import { InjectionToken } from '@angular/core';

import { Task } from './task';

/**
 * Defines the persistence port used by TasksService to load and save tasks
 * without coupling application logic to a concrete browser storage API.
 */
export interface TaskStoragePort {
  /**
   * Loads previously saved tasks, or returns null when no persisted state exists.
   */
  loadTasks(): Task[] | null;

  /**
   * Persists the full list of tasks to the underlying storage medium.
   */
  saveTasks(tasks: readonly Task[]): void;
}

/**
 * Dependency injection token for providing a TaskStoragePort implementation.
 */
export const TASK_STORAGE_TOKEN = new InjectionToken<TaskStoragePort>('TASK_STORAGE_TOKEN');
