import { Component, inject } from '@angular/core';

import type { NewTicketInput } from '@/models';
import { TicketsService } from '@/services';
import { NewTicketComponent } from '../new-ticket/new-ticket';
import { TicketComponent } from '../ticket/ticket';

/**
 * Container widget coordinating the support ticket list and creation form.
 */
@Component({
  selector: 'app-tickets',
  imports: [NewTicketComponent, TicketComponent],
  templateUrl: './tickets.html',
})
export class TicketsComponent {
  private readonly ticketsService = inject(TicketsService);

  /**
   * Reactive list of all support tickets from `TicketsService`.
   */
  readonly tickets = this.ticketsService.tickets;

  /**
   * Reactive count of currently open support tickets.
   */
  readonly openTicketCount = this.ticketsService.openTicketCount;

  /**
   * Delegates new ticket creation to `TicketsService`.
   */
  handleAddTicket(ticketInput: NewTicketInput): void {
    this.ticketsService.addTicket(ticketInput);
  }

  /**
   * Delegates closing the selected ticket to `TicketsService`.
   */
  handleCloseTicket(ticketId: string): void {
    this.ticketsService.closeTicket(ticketId);
  }
}
