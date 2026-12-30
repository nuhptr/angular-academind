/**
 * Supported sort directions for a user's task list driven by URL query params.
 */
export type TaskSortOrder = 'asc' | 'desc';

/**
 * Represents a single task assigned to a specific user.
 */
export interface Task {
  readonly id: string;
  readonly userId: string;
  readonly title: string;
  readonly summary: string;
  readonly dueDate: string;
}

/**
 * Payload captured by the NewTaskComponent form when creating a new task.
 */
export interface NewTaskInput {
  readonly title: string;
  readonly summary: string;
  readonly dueDate: string;
}
