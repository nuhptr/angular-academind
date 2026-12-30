import { Component, inject, input } from '@angular/core';
import { ErrorService } from '@/services';

/**
 * Global modal dialog displaying HTTP error feedback and allowing users
 * to dismiss the notification.
 */
@Component({
  selector: 'app-error-modal',
  standalone: true,
  templateUrl: './error-modal.html',
})
export class ErrorModalComponent {
  private readonly errorService = inject(ErrorService);

  readonly title = input<string>('HTTP Request Failed');
  readonly message = input.required<string>();

  /**
   * Dismisses the active global error notification.
   */
  onClearError(): void {
    this.errorService.clearError();
  }
}
