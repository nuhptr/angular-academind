import {
  Component,
  ElementRef,
  output,
  signal,
  viewChild,
} from '@angular/core';

import type { NewTicketInput } from '@/models';
import { ButtonComponent } from '../button/button';
import { ControlComponent } from '../control/control';
import { RectInputComponent } from '../rect-input/rect-input';

/**
 * Form for creating new support tickets demonstrating `viewChild`, template
 * reference variables, `ControlComponent` projection, and `model()` two-way binding.
 */
@Component({
  selector: 'app-new-ticket',
  imports: [ButtonComponent, ControlComponent, RectInputComponent],
  templateUrl: './new-ticket.html',
})
export class NewTicketComponent {
  /**
   * Reference to the native form element queried via Angular's signal `viewChild`.
   */
  private readonly ticketForm =
    viewChild<ElementRef<HTMLFormElement>>('ticketForm');

  /**
   * Signal synchronized two-way with `RectInputComponent` using `[(value)]`.
   */
  readonly enteredTitle = signal<string>('');

  /**
   * Emits the validated ticket payload to the parent tickets container.
   */
  readonly add = output<NewTicketInput>();

  /**
   * Validates user input, emits the new ticket payload, and resets the form.
   */
  handleSubmit(requestText: string, submitEvent: SubmitEvent): void {
    submitEvent.preventDefault();

    const trimmedTitle = this.enteredTitle().trim();
    const trimmedRequest = requestText.trim();

    if (!trimmedTitle || !trimmedRequest) {
      return;
    }

    this.add.emit({
      title: trimmedTitle,
      request: trimmedRequest,
    });

    this.enteredTitle.set('');
    this.ticketForm()?.nativeElement.reset();
  }
}
