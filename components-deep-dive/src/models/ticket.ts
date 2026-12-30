/**
 * Lifecycle state of a support ticket in the server dashboard.
 */
export type TicketStatus = 'open' | 'closed';

/**
 * Domain model representing a single support ticket submitted by an operator.
 */
export interface Ticket {
  id: string;
  title: string;
  request: string;
  status: TicketStatus;
}

/**
 * Payload emitted when creating a new support ticket from the form.
 */
export interface NewTicketInput {
  title: string;
  request: string;
}
