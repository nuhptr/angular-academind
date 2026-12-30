import { TestBed } from '@angular/core/testing';

import { Task } from '../models/task';
import { TASK_STORAGE_TOKEN, TaskStoragePort } from '../models/task-storage';
import { TasksService } from './tasks';

/**
 * In-memory storage double used to test TasksService in isolation from localStorage.
 */
class InMemoryTaskStorage implements TaskStoragePort {
  savedTasks: Task[] | null = null;

  /**
   * Returns the current in-memory task snapshot or null when empty.
   */
  loadTasks(): Task[] | null {
    return this.savedTasks;
  }

  /**
   * Captures the saved tasks array in memory for assertions.
   */
  saveTasks(tasks: readonly Task[]): void {
    this.savedTasks = [...tasks];
  }
}

describe('TasksService', () => {
  let tasksService: TasksService;
  let memoryStorage: InMemoryTaskStorage;

  beforeEach(() => {
    memoryStorage = new InMemoryTaskStorage();
    TestBed.configureTestingModule({
      providers: [
        TasksService,
        { provide: TASK_STORAGE_TOKEN, useValue: memoryStorage },
      ],
    });
    tasksService = TestBed.inject(TasksService);
  });

  it('hydrates default tasks when storage is empty', () => {
    const userTasks = tasksService.getUserTasks('u1');
    expect(userTasks.length).toBe(1);
    expect(userTasks[0].title).toBe('Master Angular');
  });

  it('adds a task for a user and persists the updated list', () => {
    tasksService.addTask(
      {
        title: 'Learn Angular Signals',
        summary: 'Practice signal inputs, outputs, and computed values.',
        dueDate: '2026-12-31',
      },
      'u2',
    );

    const userTasks = tasksService.getUserTasks('u2');
    expect(userTasks.length).toBe(1);
    expect(userTasks[0].title).toBe('Learn Angular Signals');
    expect(memoryStorage.savedTasks?.some((task) => task.userId === 'u2')).toBeTrue();
  });

  it('removes a completed task and persists the updated list', () => {
    tasksService.removeTask('t1');

    expect(tasksService.getUserTasks('u1').length).toBe(0);
    expect(memoryStorage.savedTasks?.some((task) => task.id === 't1')).toBeFalse();
  });
});
