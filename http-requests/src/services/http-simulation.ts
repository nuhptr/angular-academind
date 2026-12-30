import { Injectable, signal } from '@angular/core';
import type { HttpLogEntry } from '@/models';

/**
 * Coordinates mock HTTP error simulation and stores intercepted HTTP request logs
 * so learners can observe interceptor activity directly in the UI.
 */
@Injectable({ providedIn: 'root' })
export class HttpSimulationService {
  private logSequence = 0;
  private readonly simulateErrorState = signal<boolean>(false);
  private readonly logsState = signal<HttpLogEntry[]>([]);

  readonly simulateError = this.simulateErrorState.asReadonly();
  readonly logs = this.logsState.asReadonly();

  /**
   * Toggles simulated HTTP 500 server failures for testing error handling and rollback.
   */
  toggleSimulateError(): void {
    this.simulateErrorState.update((currentValue) => !currentValue);
  }

  /**
   * Appends a formatted HTTP request/response entry captured by loggingInterceptor.
   */
  recordLog(method: string, url: string, status: string): void {
    this.logSequence += 1;
    const entry: HttpLogEntry = {
      id: this.logSequence,
      method,
      url,
      status,
      timestamp: new Date().toLocaleTimeString(),
    };

    this.logsState.update((previousLogs) => [entry, ...previousLogs.slice(0, 7)]);
  }
}
