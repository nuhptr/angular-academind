/**
 * Domain contract representing a single task assigned to a user.
 */
export interface Task {
  /** Unique identifier for the task. */
  id: string;
  /** Identifier of the user who owns this task. */
  userId: string;
  /** Short headline describing the task. */
  title: string;
  /** Detailed notes explaining what needs to be done. */
  summary: string;
  /** ISO date string (YYYY-MM-DD) indicating the due date. */
  dueDate: string;
}

/**
 * Payload submitted when creating a new task from the dialog form.
 */
export interface NewTaskData {
  /** Short headline for the new task. */
  title: string;
  /** Detailed description for the new task. */
  summary: string;
  /** ISO date string representing the target completion date. */
  date: string;
}
