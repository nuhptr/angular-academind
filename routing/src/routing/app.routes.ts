import type { Routes } from '@angular/router';
import {
  NewTaskComponent,
  NoTaskComponent,
  NotFoundComponent,
  TasksComponent,
  UserTasksComponent,
} from '@/components';
import { canLeaveEditPage } from './can-leave-edit-page';
import { resolveUserName, resolveUserTasks, resolveUserTitle } from './user-resolvers';

/**
 * Top-level route table demonstrating dynamic params, nested children, resolvers, and guards.
 */
export const routes: Routes = [
  {
    path: '',
    component: NoTaskComponent,
    title: 'No Task Selected',
  },
  {
    path: 'users/:userId',
    component: UserTasksComponent,
    resolve: {
      userName: resolveUserName,
    },
    title: resolveUserTitle,
    children: [
      {
        path: '',
        redirectTo: 'tasks',
        pathMatch: 'prefix',
      },
      {
        path: 'tasks',
        component: TasksComponent,
        runGuardsAndResolvers: 'paramsOrQueryParamsChange',
        resolve: {
          userTasks: resolveUserTasks,
        },
      },
      {
        path: 'tasks/new',
        component: NewTaskComponent,
        canDeactivate: [canLeaveEditPage],
      },
    ],
  },
  {
    path: '**',
    component: NotFoundComponent,
    title: 'Page Not Found',
  },
];
