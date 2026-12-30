import { Component, signal } from '@angular/core';
import {
  FormArray,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

import { ACQUISITION_SOURCE_OPTIONS, USER_ROLE_OPTIONS } from '@/data';
import type { UserRole } from '@/models';
import { equalValues } from '@/validators';

/**
 * Reactive signup form demonstrating nested FormGroup cross-field validation,
 * FormArray checkbox controls, select bindings, terms agreement, and reset/submit.
 */
@Component({
  selector: 'app-reactive-signup',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './reactive-signup.html',
})
export class ReactiveSignupComponent {
  /** Selectable user role options sourced from the data layer. */
  readonly roleOptions = USER_ROLE_OPTIONS;

  /** Acquisition channel checkbox metadata bound to the source FormArray. */
  readonly sourceOptions = ACQUISITION_SOURCE_OPTIONS;

  /** Reactive signup form with nested passwords group and source FormArray. */
  readonly signupForm = new FormGroup({
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
    passwords: new FormGroup(
      {
        password: new FormControl('', {
          nonNullable: true,
          validators: [Validators.required, Validators.minLength(6)],
        }),
        confirmPassword: new FormControl('', {
          nonNullable: true,
          validators: [Validators.required, Validators.minLength(6)],
        }),
      },
      { validators: [equalValues('password', 'confirmPassword')] },
    ),
    role: new FormControl<UserRole>('student', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    source: new FormArray(
      ACQUISITION_SOURCE_OPTIONS.map(() => new FormControl(false, { nonNullable: true })),
    ),
    agree: new FormControl(false, {
      nonNullable: true,
      validators: [Validators.requiredTrue],
    }),
  });

  /** Summary message shown after a valid signup submission. */
  readonly submissionSummary = signal<string | null>(null);

  /** Returns true when the nested passwords group has mismatched password entries. */
  get passwordsDoNotMatch(): boolean {
    const passwordsGroup = this.signupForm.controls.passwords;
    return (
      passwordsGroup.touched &&
      passwordsGroup.dirty &&
      passwordsGroup.hasError('valuesNotEqual')
    );
  }

  /** Submits the signup form when valid and computes selected acquisition channels. */
  onSubmit(): void {
    if (this.signupForm.invalid) {
      this.signupForm.markAllAsTouched();
      return;
    }

    const selectedSources = this.signupForm.controls.source.value
      .map((isChecked, index) => (isChecked ? this.sourceOptions[index]?.label : null))
      .filter((label): label is string => Boolean(label));

    const summarySources = selectedSources.length > 0 ? selectedSources.join(', ') : 'None';
    this.submissionSummary.set(
      `Registered ${this.signupForm.controls.email.value} (${this.signupForm.controls.role.value}) — Sources: ${summarySources}`,
    );
    this.signupForm.reset({ role: 'student', agree: false });
  }

  /** Resets all signup controls back to their initial default values. */
  onReset(): void {
    this.signupForm.reset({ role: 'student', agree: false });
    this.submissionSummary.set(null);
  }
}
