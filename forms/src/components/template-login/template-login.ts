import { afterNextRender, Component, DestroyRef, inject, signal, viewChild } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { debounceTime } from 'rxjs';

import { FormDraftService } from '@/services';

/**
 * Template-driven login form demonstrating ngModel, viewChild(NgForm),
 * built-in HTML validation directives, and debounced localStorage draft persistence.
 */
@Component({
  selector: 'app-template-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './template-login.html',
})
export class TemplateLoginComponent {
  private readonly draftService = inject(FormDraftService);
  private readonly destroyRef = inject(DestroyRef);

  /** Signal query referencing the template-driven NgForm directive instance. */
  readonly loginForm = viewChild<NgForm>('loginForm');

  /** Readonly draft email signal synced with localStorage. */
  readonly savedDraftEmail = this.draftService.savedEmail;

  /** Stores the last submitted email for instant learner feedback. */
  readonly submittedEmail = signal<string | null>(null);

  constructor() {
    afterNextRender(() => {
      const formInstance = this.loginForm();
      if (!formInstance) {
        return;
      }

      const initialEmail = this.draftService.savedEmail();
      if (initialEmail) {
        setTimeout(() => {
          formInstance.controls['email']?.setValue(initialEmail);
        });
      }

      const subscription = formInstance.valueChanges
        ?.pipe(debounceTime(400))
        .subscribe((formValue: { email?: string }) => {
          if (typeof formValue.email === 'string') {
            this.draftService.saveDraftEmail(formValue.email);
          }
        });

      this.destroyRef.onDestroy(() => subscription?.unsubscribe());
    });
  }

  /** Handles form submission when all template-driven controls are valid. */
  onSubmit(formInstance: NgForm): void {
    if (formInstance.invalid) {
      formInstance.form.markAllAsTouched();
      return;
    }

    const enteredEmail = String(formInstance.value['email'] ?? '');
    this.submittedEmail.set(enteredEmail);
    this.draftService.clearDraftEmail();
    formInstance.resetForm();
  }

  /** Clears the saved draft email from localStorage and the form control. */
  onClearDraft(): void {
    this.draftService.clearDraftEmail();
    this.loginForm()?.controls['email']?.setValue('');
  }
}
