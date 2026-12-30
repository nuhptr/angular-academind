/**
 * Single bar data point displayed inside the traffic chart widget.
 */
export interface TrafficPoint {
  id: string;
  label: string;
  value: number;
}

/**
 * Possible operational health states reported by the server monitor.
 */
export type ServerStatus = 'online' | 'offline' | 'unknown';

/**
 * Accessible badge metadata passed to dashboard widget headers.
 */
export interface DashboardImage {
  symbol: string;
  alt: string;
}
