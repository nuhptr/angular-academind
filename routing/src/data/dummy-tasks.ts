import type { Task } from '@/models';

/**
 * Initial seed tasks distributed across users for the multi-page task manager.
 */
export const DUMMY_TASKS: readonly Task[] = [
  {
    id: 'task-1',
    userId: 'user-1',
    title: 'Configure Nested Child Routes',
    summary: 'Wire /users/:userId/tasks and /users/:userId/tasks/new under UserTasksComponent.',
    dueDate: '2026-05-10',
  },
  {
    id: 'task-2',
    userId: 'user-1',
    title: 'Add Route Resolvers',
    summary: 'Preload userName, page title, and sorted userTasks before rendering the view.',
    dueDate: '2026-05-14',
  },
  {
    id: 'task-3',
    userId: 'user-2',
    title: 'Refine Active Navigation State',
    summary: 'Highlight the selected user link with routerLinkActive and accessible contrast.',
    dueDate: '2026-05-18',
  },
  {
    id: 'task-4',
    userId: 'user-3',
    title: 'Guard Unsaved Form Changes',
    summary: 'Implement CanDeactivateFn so accidental navigation prompts before losing drafts.',
    dueDate: '2026-05-22',
  },
];
