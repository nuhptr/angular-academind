import { Directive, ElementRef, inject, input } from '@angular/core';

import { LogDirective } from './log';

/**
 * Attribute directive for anchor elements that asks confirmation before leaving
 * the application and appends a tracking query parameter to the target URL.
 */
@Directive({
  selector: 'a[appSafeLink]',
  hostDirectives: [LogDirective],
  host: {
    '(click)': 'onConfirmLeavePage($event)',
  },
})
export class SafeLinkDirective {
  readonly queryParam = input('myapp', { alias: 'appSafeLink' });

  private readonly hostElementRef = inject<ElementRef<HTMLAnchorElement>>(ElementRef);

  /**
   * Prompts the user for confirmation and appends the configured query parameter
   * to the anchor href if confirmed, or prevents navigation otherwise.
   */
  onConfirmLeavePage(event: MouseEvent): void {
    const wantsToLeave = window.confirm('Do you want to leave the app?');

    if (wantsToLeave) {
      const targetUrl = new URL(this.hostElementRef.nativeElement.href);
      targetUrl.searchParams.set('from', this.queryParam());
      this.hostElementRef.nativeElement.href = targetUrl.toString();
      return;
    }

    event.preventDefault();
  }
}
