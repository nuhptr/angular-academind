import { computed, Injectable, signal } from '@angular/core';

import { INITIAL_TICKETS } from '@/data';
import type { NewTicketInput, Ticket } from '@/models';

/**
 * Manages reactive support ticket state for creating and closing tickets.
 */
@Injectable({ providedIn: 'root' })
export class TicketsService {
  private readonly ticketsSignal = signal<Ticket[]>([...INITIAL_TICKETS]);

  /**
   * Read-only signal exposing the current list of support tickets.
   */
  readonly tickets = this.ticketsSignal.asReadonly();

  /**
   * Computed count of tickets that are still open.
   */
  readonly openTicketCount = computed(
    () =>
      this.ticketsSignal().filter((ticket) => ticket.status === 'open').length,
  );

  /**
   * Prepends a newly submitted ticket with an open status to the ticket list.
   */
  addTicket(input: NewTicketInput): void {
    const createdTicket: Ticket = {
      id: `ticket-${Date.now()}`,
      title: input.title,
      request: input.request,
      status: 'open',
    };

    this.ticketsSignal.update((existingTickets) => [
      createdTicket,
      ...existingTickets,
    ]);
  }

  /**
   * Marks the matching support ticket as closed without mutating existing state.
   */
  closeTicket(ticketId: string): void {
    this.ticketsSignal.update((existingTickets) =>
      existingTickets.map((ticket) =>
        ticket.id === ticketId ? { ...ticket, status: 'closed' } : ticket,
      ),
    );
  }
}
