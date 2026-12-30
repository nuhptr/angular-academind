import type { CanDeactivateFn } from '@angular/router';
import type { NewTaskComponent } from '@/components';

/**
 * Prompts for confirmation before leaving NewTaskComponent if unsaved input exists.
 */
export const canLeaveEditPage: CanDeactivateFn<NewTaskComponent> = (
  component: NewTaskComponent,
): boolean => {
  if (component.submitted) {
    return true;
  }

  const hasUnsavedDraft =
    component.enteredTitle().trim().length > 0 ||
    component.enteredSummary().trim().length > 0 ||
    component.enteredDate().trim().length > 0;

  if (hasUnsavedDraft) {
    return window.confirm('You have unsaved task changes. Leave this page anyway?');
  }

  return true;
};
