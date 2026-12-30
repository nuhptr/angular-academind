import {
  Component,
  contentChild,
  ElementRef,
  inject,
  input,
} from '@angular/core';

/**
 * Form field wrapper demonstrating host bindings, multi-selector content projection,
 * and querying projected form controls via `contentChild`.
 */
@Component({
  selector: 'app-control',
  templateUrl: './control.html',
  host: {
    class: 'block space-y-1.5',
    '(click)': 'handleHostClick()',
  },
})
export class ControlComponent {
  private readonly hostElement = inject(ElementRef<HTMLElement>);

  /**
   * Visible label rendered above the projected input or textarea element.
   */
  readonly label = input.required<string>();

  /**
   * Projected input or textarea element tagged with `#inputControl`.
   */
  private readonly projectedControl =
    contentChild<ElementRef<HTMLInputElement | HTMLTextAreaElement>>(
      'inputControl',
    );

  /**
   * Focuses the projected input control when the wrapper host is clicked.
   */
  handleHostClick(): void {
    const controlElement = this.projectedControl()?.nativeElement;

    if (controlElement && document.activeElement !== controlElement) {
      controlElement.focus();
    }

    this.hostElement.nativeElement.dataset['interacted'] = 'true';
  }
}
