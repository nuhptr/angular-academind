import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TasksService } from '@/services';

/**
 * Form component that creates new tasks through the root-provided TasksService.
 */
@Component({
  selector: 'app-new-task',
  imports: [FormsModule],
  templateUrl: './new-task.html',
})
export class NewTaskComponent {
  private readonly tasksService = inject(TasksService);

  /**
   * Signal-backed form field holding the pending task title.
   */
  readonly enteredTitle = signal('');

  /**
   * Signal-backed form field holding the pending task description.
   */
  readonly enteredDescription = signal('');

  /**
   * Validates inputs, submits a new task to TasksService, and resets the form fields.
   */
  onAddTask(): void {
    const trimmedTitle = this.enteredTitle().trim();
    const trimmedDescription = this.enteredDescription().trim();

    if (!trimmedTitle) {
      return;
    }

    this.tasksService.addTask({
      title: trimmedTitle,
      description: trimmedDescription || 'No description provided.',
    });

    this.enteredTitle.set('');
    this.enteredDescription.set('');
  }
}
