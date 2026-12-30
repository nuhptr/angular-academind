import { Component, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { emailIsUnique, mustContainQuestionMark } from '@/validators';

/**
 * Reactive login form showcasing programmatic FormGroup/FormControl setup,
 * built-in validators, custom sync validator, and custom async validator.
 */
@Component({
  selector: 'app-reactive-login',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './reactive-login.html',
})
export class ReactiveLoginComponent {
  /** Reactive form model with sync and async validation rules. */
  readonly loginForm = new FormGroup({
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
      asyncValidators: [emailIsUnique],
    }),
    password: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(6), mustContainQuestionMark],
    }),
  });

  /** Captures the last successfully submitted email for feedback display. */
  readonly submittedEmail = signal<string | null>(null);

  /** Returns true when the email control is touched, dirty, and invalid. */
  get emailIsInvalid(): boolean {
    const emailControl = this.loginForm.controls.email;
    return emailControl.touched && emailControl.dirty && emailControl.invalid;
  }

  /** Returns true when the async emailIsUnique validator flags a reserved email. */
  get emailIsNotUnique(): boolean {
    return this.loginForm.controls.email.hasError('notUnique');
  }

  /** Returns true when the password control is touched, dirty, and invalid. */
  get passwordIsInvalid(): boolean {
    const passwordControl = this.loginForm.controls.password;
    return passwordControl.touched && passwordControl.dirty && passwordControl.invalid;
  }

  /** Returns true when the custom question-mark validator failed on password. */
  get passwordMissingQuestionMark(): boolean {
    return this.loginForm.controls.password.hasError('doesNotContainQuestionMark');
  }

  /** Validates and submits the reactive login form. */
  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const enteredEmail = this.loginForm.controls.email.value;
    this.submittedEmail.set(enteredEmail);
    this.loginForm.reset();
  }
}
