import { Component, inject } from '@angular/core';
import {
  AvailablePlacesComponent,
  ErrorModalComponent,
  UserPlacesComponent,
} from '@/components';
import { ErrorService, HttpSimulationService } from '@/services';

/**
 * Root Place Picker component coordinating user/available place sections,
 * simulated HTTP error toggling, live interceptor logs, and the global error modal.
 */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    AvailablePlacesComponent,
    UserPlacesComponent,
    ErrorModalComponent,
  ],
  templateUrl: './app.html',
})
export class App {
  private readonly errorService = inject(ErrorService);
  private readonly simulationService = inject(HttpSimulationService);

  readonly error = this.errorService.error;
  readonly simulateError = this.simulationService.simulateError;
  readonly httpLogs = this.simulationService.logs;

  /**
   * Toggles mock HTTP 500 error responses to demonstrate optimistic rollback.
   */
  onToggleSimulateError(): void {
    this.simulationService.toggleSimulateError();
  }
}
