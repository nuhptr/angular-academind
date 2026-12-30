import type { User } from '@/models';

/**
 * Initial seed dataset of users displayed in the sidebar selector.
 */
export const DUMMY_USERS: readonly User[] = [
  { id: 'u1', name: 'Jasmine Washington', initials: 'JW' },
  { id: 'u2', name: 'Emily Thompson', initials: 'ET' },
  { id: 'u3', name: 'Marcus Johnson', initials: 'MJ' },
  { id: 'u4', name: 'David Miller', initials: 'DM' },
  { id: 'u5', name: 'Priya Patel', initials: 'PP' },
  { id: 'u6', name: 'Arjun Singh', initials: 'AS' },
];
