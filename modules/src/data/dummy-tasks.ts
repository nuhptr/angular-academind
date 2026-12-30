import type { Task } from '@/models';

/**
 * Initial seed dataset of tasks pre-populated across team members.
 */
export const DUMMY_TASKS: readonly Task[] = [
  {
    id: 't1',
    userId: 'u1',
    title: 'Master NgModule Architecture',
    summary: 'Learn how declarations, imports, exports, and bootstrap work together.',
    dueDate: '2025-12-31',
  },
  {
    id: 't2',
    userId: 'u3',
    title: 'Split Feature Modules',
    summary: 'Organize shared UI wrappers and task components into dedicated modules.',
    dueDate: '2025-05-31',
  },
  {
    id: 't3',
    userId: 'u3',
    title: 'Migrate Templates Safely',
    summary: 'Keep FormsModule and CommonModule scoped to the TasksModule.',
    dueDate: '2025-06-15',
  },
];
