import { Directive, ElementRef, inject } from '@angular/core';

/**
 * Attribute and host directive that logs click interactions on its host element.
 */
@Directive({
  selector: '[appLog]',
  host: {
    '(click)': 'onLog()',
  },
})
export class LogDirective {
  private readonly hostElementRef = inject(ElementRef);

  /**
   * Outputs a click log entry along with the underlying DOM host element.
   */
  onLog(): void {
    console.log('CLICKED', this.hostElementRef.nativeElement);
  }
}
