import type { Routes } from '@angular/router';
import { HomeComponent } from '@/components';

/**
 * Application routes combining an eager home view with loadComponent and loadChildren lazy chunks.
 */
export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    title: 'Deferrable Views Showcase',
  },
  {
    path: 'analytics',
    title: 'Lazy Analytics',
    loadComponent: () =>
      import('../components/analytics/analytics').then(
        (analyticsModule) => analyticsModule.AnalyticsComponent,
      ),
  },
  {
    path: 'reports',
    loadChildren: () =>
      import('./reports.routes').then((reportsModule) => reportsModule.REPORTS_ROUTES),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
