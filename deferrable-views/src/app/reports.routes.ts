import type { Routes } from '@angular/router';
import { ReportsComponent } from '@/components';

/**
 * Lazy-loaded child route definitions imported dynamically via loadChildren.
 */
export const REPORTS_ROUTES: Routes = [
  {
    path: '',
    component: ReportsComponent,
    title: 'Code Splitting Reports',
  },
];
