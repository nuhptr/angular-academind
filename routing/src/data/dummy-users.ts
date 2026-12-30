import type { User } from '@/models';

/**
 * Seed user list displayed in the navigation sidebar to switch user routes.
 */
export const DUMMY_USERS: readonly User[] = [
  {
    id: 'user-1',
    name: 'Jasmine Washington',
    role: 'Frontend Architect',
    initials: 'JW',
  },
  {
    id: 'user-2',
    name: 'Emily Thompson',
    role: 'Product Designer',
    initials: 'ET',
  },
  {
    id: 'user-3',
    name: 'Marcus Johnson',
    role: 'Platform Engineer',
    initials: 'MJ',
  },
  {
    id: 'user-4',
    name: 'David Miller',
    role: 'QA Lead',
    initials: 'DM',
  },
];
