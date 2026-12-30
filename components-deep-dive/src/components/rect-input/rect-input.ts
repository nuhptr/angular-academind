import { Component, input, model } from '@angular/core';

/**
 * Custom text field demonstrating Angular signal-based two-way binding with `model()`.
 */
@Component({
  selector: 'app-rect-input',
  templateUrl: './rect-input.html',
})
export class RectInputComponent {
  /**
   * Two-way bound text value synchronized with the parent component via `[(value)]`.
   */
  readonly value = model<string>('');

  /**
   * Optional placeholder displayed when the input is empty.
   */
  readonly placeholder = input<string>('');

  /**
   * Updates the model signal whenever the user types into the input element.
   */
  handleInput(event: Event): void {
    const targetInput = event.target as HTMLInputElement;
    this.value.set(targetInput.value);
  }
}
