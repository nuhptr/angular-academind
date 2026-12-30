import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';
import { Observable, of } from 'rxjs';

import { RESERVED_EMAILS } from '@/data';

/**
 * Synchronous custom validator ensuring a password control contains a question mark.
 */
export function mustContainQuestionMark(control: AbstractControl): ValidationErrors | null {
  const controlValue = String(control.value ?? '');
  if (controlValue.includes('?')) {
    return null;
  }

  return { doesNotContainQuestionMark: true };
}

/**
 * Asynchronous custom validator simulating a uniqueness check against reserved emails.
 */
export function emailIsUnique(control: AbstractControl): Observable<ValidationErrors | null> {
  const normalizedEmail = String(control.value ?? '').trim().toLowerCase();
  const isReserved = RESERVED_EMAILS.includes(normalizedEmail);

  if (isReserved) {
    return of({ notUnique: true });
  }

  return of(null);
}

/**
 * Cross-field FormGroup validator verifying that two sibling controls hold identical values.
 */
export function equalValues(controlNameOne: string, controlNameTwo: string): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const firstValue = control.get(controlNameOne)?.value;
    const secondValue = control.get(controlNameTwo)?.value;

    if (firstValue === secondValue) {
      return null;
    }

    return { valuesNotEqual: true };
  };
}
