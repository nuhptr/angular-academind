import { Provider } from '@angular/core';
import { TASK_STATUS_OPTIONS, Task, TaskStatusOption } from '@/models';

/**
 * Static status options mapped between dropdown values and domain TaskStatus values.
 */
export const TASK_STATUS_OPTIONS_DATA: readonly TaskStatusOption[] = [
  {
    value: 'open',
    taskStatus: 'OPEN',
    text: 'Open',
  },
  {
    value: 'in-progress',
    taskStatus: 'IN_PROGRESS',
    text: 'In-Progress',
  },
  {
    value: 'done',
    taskStatus: 'DONE',
    text: 'Completed',
  },
];

/**
 * Element-injector provider binding TASK_STATUS_OPTIONS to static status metadata.
 */
export const taskStatusOptionsProvider: Provider = {
  provide: TASK_STATUS_OPTIONS,
  useValue: TASK_STATUS_OPTIONS_DATA,
};

/**
 * Seed tasks loaded when TasksService initializes so the tracker has immediate content.
 */
export const INITIAL_TASKS: readonly Task[] = [
  {
    id: 'task-1',
    title: 'Explore Root Injector',
    description: 'Inspect how TasksService and LoggingService are shared across the app.',
    status: 'IN_PROGRESS',
  },
  {
    id: 'task-2',
    title: 'Inspect Element Injector',
    description: 'Trace how TASK_STATUS_OPTIONS is provided on TasksListComponent.',
    status: 'OPEN',
  },
];
