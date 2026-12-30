import { Component, inject } from '@angular/core';
import { NewTaskComponent, TasksListComponent } from '@/components';
import { LoggingService } from '@/services';

/**
 * Root shell component composing the Task Tracker and live LoggingService output.
 */
@Component({
  selector: 'app-root',
  imports: [NewTaskComponent, TasksListComponent],
  templateUrl: './app.html',
})
export class AppComponent {
  private readonly loggingService = inject(LoggingService);

  /**
   * Live Signal of audit log entries recorded by LoggingService.
   */
  readonly logs = this.loggingService.allLogs;

  /**
   * Clears all entries in the live activity log panel.
   */
  onClearLogs(): void {
    this.loggingService.clearLogs();
  }
}
