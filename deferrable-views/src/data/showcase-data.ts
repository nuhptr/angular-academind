import type { OfferHighlight, PerformanceMetric, ReportSummary } from '@/models';

/**
 * Sample bundle telemetry rendered when the lazy AnalyticsComponent route activates.
 */
export const ANALYTICS_METRICS: readonly PerformanceMetric[] = [
  {
    id: 'metric-initial',
    label: 'Initial Bundle Reduction',
    value: '-42%',
    detail: 'Heavy offer & widget chunks stay out of main.js until triggered.',
  },
  {
    id: 'metric-lcp',
    label: 'Largest Contentful Paint',
    value: '0.9s',
    detail: 'Above-the-fold content hydrates immediately without waiting for deferred views.',
  },
  {
    id: 'metric-prefetch',
    label: 'Idle Prefetch Hit Rate',
    value: '96%',
    detail: 'prefetch on idle downloads the chunk before the user scrolls down.',
  },
];

/**
 * Promotional content displayed by HeavyOfferComponent once scrolled into view.
 */
export const SPECIAL_OFFER: OfferHighlight = {
  badge: 'Viewport Deferred Chunk',
  headline: 'Unlock Instant Bundle Splitting with @defer',
  description:
    'This component was prefetched during browser idle time and rendered only when scrolled into the viewport.',
  savingsLabel: 'Loaded on viewport',
};

/**
 * Summary cards displayed inside the lazy-loaded Reports feature route.
 */
export const REPORT_SUMMARIES: readonly ReportSummary[] = [
  {
    id: 'report-1',
    title: 'Route-Level Code Splitting',
    chunkName: 'reports-routes.chunk.js',
    status: 'Loaded via loadChildren',
  },
  {
    id: 'report-2',
    title: 'Standalone Component Lazy Load',
    chunkName: 'analytics.chunk.js',
    status: 'Loaded via loadComponent',
  },
  {
    id: 'report-3',
    title: 'Template-Level Deferrable Blocks',
    chunkName: 'heavy-offer.chunk.js',
    status: 'Loaded via @defer triggers',
  },
];
