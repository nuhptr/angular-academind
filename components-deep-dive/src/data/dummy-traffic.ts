import type { Ticket, TrafficPoint } from '@/models';

/**
 * Seed traffic metrics rendered as proportional bars in the traffic widget.
 */
export const DUMMY_TRAFFIC: readonly TrafficPoint[] = [
  { id: 'day-1', label: 'Mon', value: 433 },
  { id: 'day-2', label: 'Tue', value: 260 },
  { id: 'day-3', label: 'Wed', value: 290 },
  { id: 'day-4', label: 'Thu', value: 410 },
  { id: 'day-5', label: 'Fri', value: 397 },
  { id: 'day-6', label: 'Sat', value: 488 },
  { id: 'day-7', label: 'Sun', value: 589 },
];

/**
 * Initial support tickets preloaded so the dashboard displays sample entries.
 */
export const INITIAL_TICKETS: readonly Ticket[] = [
  {
    id: 'ticket-1',
    title: 'High latency on EU cluster',
    request: 'API response times spiked above 800ms after the latest rollout.',
    status: 'open',
  },
  {
    id: 'ticket-2',
    title: 'Renew staging TLS certificate',
    request: 'Automated renewal skipped staging-api; please verify certbot job.',
    status: 'closed',
  },
];
