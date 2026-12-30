import { Component, inject, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { TasksService } from '@/services';

/**
 * Form view for adding a task, protected by canLeaveEditPage against accidental exit.
 */
@Component({
  selector: 'app-new-task',
  imports: [FormsModule, RouterLink],
  templateUrl: './new-task.html',
})
export class NewTaskComponent {
  private readonly tasksService = inject(TasksService);
  private readonly router = inject(Router);

  /**
   * Inherited userId route parameter used to associate the newly created task.
   */
  readonly userId = input.required<string>();

  /**
   * Reactive form field signals inspected by the CanDeactivate route guard.
   */
  readonly enteredTitle = signal('');
  readonly enteredSummary = signal('');
  readonly enteredDate = signal('');

  /**
   * Indicates whether the form was intentionally submitted to bypass CanDeactivate.
   */
  submitted = false;

  /**
   * Persists the new task and navigates back to the user's task list replacing history.
   */
  onSubmit(): void {
    if (!this.enteredTitle().trim()) {
      return;
    }

    this.tasksService.addTask(
      {
        title: this.enteredTitle(),
        summary: this.enteredSummary(),
        dueDate: this.enteredDate() || new Date().toISOString().slice(0, 10),
      },
      this.userId(),
    );

    this.submitted = true;
    this.router.navigate(['/users', this.userId(), 'tasks'], {
      replaceUrl: true,
    });
  }
}
