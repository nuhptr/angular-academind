import { inject } from '@angular/core';
import type { ActivatedRouteSnapshot, ResolveFn, RouterStateSnapshot } from '@angular/router';
import type { Task, TaskSortOrder } from '@/models';
import { TasksService } from '@/services';

/**
 * Resolves the display name of the selected user from the :userId route parameter.
 */
export const resolveUserName: ResolveFn<string> = (
  activatedRoute: ActivatedRouteSnapshot,
  _routerState: RouterStateSnapshot,
): string => {
  const tasksService = inject(TasksService);
  const userId = activatedRoute.paramMap.get('userId') ?? '';
  return tasksService.findUserById(userId)?.name ?? 'Unknown User';
};

/**
 * Dynamically resolves the browser document title for the selected user's task view.
 */
export const resolveUserTitle: ResolveFn<string> = (
  activatedRoute: ActivatedRouteSnapshot,
  routerState: RouterStateSnapshot,
): string => {
  const userName = resolveUserName(activatedRoute, routerState);
  return `${userName}'s Tasks`;
};

/**
 * Resolves and sorts a user's tasks using the :userId param and optional ?order query param.
 */
export const resolveUserTasks: ResolveFn<Task[]> = (
  activatedRoute: ActivatedRouteSnapshot,
  _routerState: RouterStateSnapshot,
): Task[] => {
  const tasksService = inject(TasksService);
  const userId = activatedRoute.paramMap.get('userId') ?? '';
  const queryOrder = activatedRoute.queryParamMap.get('order');
  const sortOrder: TaskSortOrder = queryOrder === 'asc' ? 'asc' : 'desc';
  return tasksService.getUserTasks(userId, sortOrder);
};
