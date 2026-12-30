import { InjectionToken } from '@angular/core';

/**
 * Identifiers for the three interactive form labs in the tab switcher.
 */
export type FormTab = 'template-login' | 'reactive-login' | 'reactive-signup';

/**
 * Supported user roles selectable in the reactive signup form.
 */
export type UserRole = 'student' | 'teacher' | 'employee' | 'founder' | 'other';

/**
 * Selectable option for the signup role dropdown.
 */
export interface RoleOption {
  value: UserRole;
  label: string;
}

/**
 * Checkbox option describing how the user discovered the platform.
 */
export interface AcquisitionSourceOption {
  id: string;
  label: string;
}

/**
 * Tab metadata rendered by the root form lab switcher.
 */
export interface FormTabItem {
  id: FormTab;
  label: string;
  badge: string;
}

/**
 * Port abstraction for persisting and restoring login form drafts.
 */
export interface DraftStoragePort {
  /** Loads the previously saved draft email, or an empty string if absent. */
  loadDraftEmail(): string;
  /** Persists the current draft email so it survives page reloads. */
  saveDraftEmail(email: string): void;
  /** Removes any stored draft email after a successful form submission. */
  clearDraftEmail(): void;
}

/**
 * Injection token decoupling form draft services from concrete browser storage.
 */
export const DRAFT_STORAGE_TOKEN = new InjectionToken<DraftStoragePort>('DRAFT_STORAGE_TOKEN');
