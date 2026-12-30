import { Injectable, signal } from '@angular/core';
import { LogEntry } from '@/models';

/**
 * Root-level service storing timestamped diagnostic logs in a reactive Signal.
 */
@Injectable({
  providedIn: 'root',
})
export class LoggingService {
  private readonly logEntries = signal<readonly LogEntry[]>([]);

  /**
   * Read-only Signal exposing recorded audit log entries in reverse chronological order.
   */
  readonly allLogs = this.logEntries.asReadonly();

  /**
   * Appends a new timestamped log message to the reactive log feed.
   */
  log(message: string): void {
    const timestamp = new Date().toLocaleTimeString();
    const newEntry: LogEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      timestamp,
      message,
    };

    this.logEntries.update((existingLogs) => [newEntry, ...existingLogs]);
  }

  /**
   * Clears all recorded log entries from the activity panel.
   */
  clearLogs(): void {
    this.logEntries.set([]);
  }
}
