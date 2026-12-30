import type { AcquisitionSourceOption, FormTabItem, RoleOption } from '@/models';

/**
 * Role choices displayed inside the reactive signup select control.
 */
export const USER_ROLE_OPTIONS: readonly RoleOption[] = [
  { value: 'student', label: 'Student' },
  { value: 'teacher', label: 'Teacher' },
  { value: 'employee', label: 'Employee' },
  { value: 'founder', label: 'Founder' },
  { value: 'other', label: 'Other' },
];

/**
 * Acquisition channel checkboxes mapped to a Reactive FormArray.
 */
export const ACQUISITION_SOURCE_OPTIONS: readonly AcquisitionSourceOption[] = [
  { id: 'google', label: 'Google Search' },
  { id: 'friend', label: 'Referred by Friend' },
  { id: 'other', label: 'Other Channel' },
];

/**
 * Reserved email addresses rejected by the async uniqueness validator.
 */
export const RESERVED_EMAILS: readonly string[] = [
  'test@example.com',
  'admin@academind.com',
];

/**
 * Navigation tabs enabling side-by-side exploration of all three form labs.
 */
export const FORM_LAB_TABS: readonly FormTabItem[] = [
  { id: 'template-login', label: 'Template-Driven Login', badge: 'ngModel' },
  { id: 'reactive-login', label: 'Reactive Login', badge: 'FormGroup' },
  { id: 'reactive-signup', label: 'Reactive Signup', badge: 'Nested & Array' },
];
