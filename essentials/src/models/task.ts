/**
 * Represents a persisted task item assigned to a specific user.
 */
export interface Task {
  readonly id: string;
  readonly userId: string;
  readonly title: string;
  readonly summary: string;
  readonly dueDate: string;
}

/**
 * Represents the form payload submitted when creating a new task.
 */
export interface NewTaskData {
  readonly title: string;
  readonly summary: string;
  readonly dueDate: string;
}
