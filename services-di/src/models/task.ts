import { InjectionToken } from '@angular/core';

/**
 * Represents the lifecycle status of a tracked task.
 */
export type TaskStatus = 'OPEN' | 'IN_PROGRESS' | 'DONE';

/**
 * Domain entity representing a single task item in the Task Tracker.
 */
export interface Task {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly status: TaskStatus;
}

/**
 * Option metadata used to render task status selectors and filter badges.
 */
export interface TaskStatusOption {
  readonly value: 'open' | 'in-progress' | 'done';
  readonly taskStatus: TaskStatus;
  readonly text: string;
}

/**
 * Timestamped audit entry recorded by the application logging service.
 */
export interface LogEntry {
  readonly id: string;
  readonly timestamp: string;
  readonly message: string;
}

/**
 * Dependency Injection token for providing task status options via an Element Injector.
 */
export const TASK_STATUS_OPTIONS = new InjectionToken<readonly TaskStatusOption[]>(
  'task-status-options'
);
