import { Injectable } from '@angular/core';

import { Task } from '../models/task';
import { TaskStoragePort } from '../models/task-storage';

const TASKS_STORAGE_KEY = 'tasks';

/**
 * Persists and retrieves tasks using browser localStorage while guarding
 * against unavailable storage or malformed JSON payloads.
 */
@Injectable({ providedIn: 'root' })
export class LocalStorageTaskStorage implements TaskStoragePort {
  /**
   * Reads and parses the stored task array from localStorage when available.
   */
  loadTasks(): Task[] | null {
    if (typeof localStorage === 'undefined') {
      return null;
    }

    const rawTasks = localStorage.getItem(TASKS_STORAGE_KEY);
    if (!rawTasks) {
      return null;
    }

    try {
      const parsedTasks: unknown = JSON.parse(rawTasks);
      return Array.isArray(parsedTasks) ? (parsedTasks as Task[]) : null;
    } catch {
      return null;
    }
  }

  /**
   * Serializes and writes the task collection to localStorage.
   */
  saveTasks(tasks: readonly Task[]): void {
    if (typeof localStorage === 'undefined') {
      return;
    }

    localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks));
  }
}
