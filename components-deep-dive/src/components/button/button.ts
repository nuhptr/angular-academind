import { Component } from '@angular/core';

/**
 * Reusable action button styled via attribute selector with multi-slot content projection
 * and a default fallback icon slot.
 */
@Component({
  selector: 'button[appButton], a[appButton]',
  templateUrl: './button.html',
  host: {
    class:
      'inline-flex cursor-pointer items-center gap-2 rounded-md bg-violet-600 px-3.5 py-2 text-sm font-medium text-white transition hover:bg-violet-500 focus-visible:outline-2 focus-visible:outline-violet-400',
  },
})
export class ButtonComponent {}
