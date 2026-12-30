import { Component, input, output, signal } from '@angular/core';

import type { Ticket } from '@/models';

/**
 * Displays a single support ticket with expandable request details and a close action.
 */
@Component({
  selector: 'app-ticket',
  templateUrl: './ticket.html',
})
export class TicketComponent {
  /**
   * Ticket entity rendered by this row item.
   */
  readonly ticket = input.required<Ticket>();

  /**
   * Emits when the user marks an open ticket as completed.
   */
  readonly close = output<void>();

  /**
   * Tracks whether the full ticket request description is expanded.
   */
  readonly detailsVisible = signal<boolean>(false);

  /**
   * Toggles visibility of the ticket request details panel.
   */
  toggleDetails(): void {
    this.detailsVisible.update((isVisible) => !isVisible);
  }

  /**
   * Notifies the parent container to transition this ticket to closed status.
   */
  handleMarkAsCompleted(): void {
    this.close.emit();
  }
}
