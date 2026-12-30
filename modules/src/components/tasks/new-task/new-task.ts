import { Component, inject, input, output, signal } from '@angular/core';
import { TasksService } from '@/services';

/**
 * Modal dialog form for creating a new task assigned to the active user.
 * Relies on `FormsModule` provided by `TasksModule` for `[(ngModel)]`.
 */
@Component({
  selector: 'app-new-task',
  standalone: false,
  templateUrl: './new-task.html',
})
export class NewTaskComponent {
  private readonly tasksService = inject(TasksService);

  /** Identifier of the user who will own the newly created task. */
  readonly userId = input.required<string>();
  /** Emits when the modal should be dismissed after cancel or submit. */
  readonly close = output<void>();

  /** Reactive form field storing the task headline. */
  readonly enteredTitle = signal('');
  /** Reactive form field storing the task description. */
  readonly enteredSummary = signal('');
  /** Reactive form field storing the ISO due date. */
  readonly enteredDate = signal('');

  /**
   * Dismisses the modal without saving a new task.
   */
  onCancel(): void {
    this.close.emit();
  }

  /**
   * Persists the entered task data to `TasksService` and closes the modal.
   */
  onSubmit(): void {
    if (!this.enteredTitle().trim()) {
      return;
    }

    this.tasksService.addTask(
      {
        title: this.enteredTitle().trim(),
        summary: this.enteredSummary().trim(),
        date: this.enteredDate() || new Date().toISOString().slice(0, 10),
      },
      this.userId()
    );
    this.close.emit();
  }
}
