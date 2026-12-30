import type { LearningResource } from '@/models';

/**
 * Curated list of external learning resources protected by SafeLinkDirective.
 */
export const LEARNING_RESOURCES: readonly LearningResource[] = [
  {
    id: 'angular-docs',
    title: 'Angular Documentation',
    url: 'https://angular.dev',
    queryParam: 'myapp-docs-link',
    description: 'Official guides, API references, and interactive tutorials.',
  },
  {
    id: 'academind-courses',
    title: 'Academind Courses',
    url: 'https://academind.com/courses',
    queryParam: 'myapp-courses-link',
    description: 'In-depth Angular and web development video courses.',
  },
  {
    id: 'google-search',
    title: 'Google Search',
    url: 'https://www.google.com',
    queryParam: 'myapp-search-link',
    description: 'Quickly look up Angular patterns and community solutions.',
  },
];
