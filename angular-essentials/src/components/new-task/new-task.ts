import { Component, inject, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { TasksService } from '../../services/tasks';

/**
 * Displays a modal dialog form for creating a new task assigned to the active
 * user, using signal-backed two-way binding and submitting through TasksService.
 */
@Component({
  selector: 'app-new-task',
  imports: [FormsModule],
  templateUrl: './new-task.html',
})
export class NewTaskComponent {
  readonly userId = input.required<string>();
  readonly close = output<void>();

  readonly enteredTitle = signal('');
  readonly enteredSummary = signal('');
  readonly enteredDate = signal('');

  private readonly tasksService = inject(TasksService);

  /**
   * Dismisses the dialog without creating a task.
   */
  onCancel(): void {
    this.close.emit();
  }

  /**
   * Persists the entered task data for the active user and closes the dialog.
   */
  onSubmit(): void {
    const trimmedTitle = this.enteredTitle().trim();
    if (!trimmedTitle) {
      return;
    }

    this.tasksService.addTask(
      {
        title: trimmedTitle,
        summary: this.enteredSummary().trim(),
        dueDate: this.enteredDate(),
      },
      this.userId(),
    );
    this.close.emit();
  }
}
