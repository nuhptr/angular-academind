import { Component } from '@angular/core';

/**
 * Reusable container component using content projection (`ng-content`).
 * Declared and exported by `SharedModule` for use across feature modules.
 */
@Component({
  selector: 'app-card',
  standalone: false,
  templateUrl: './card.html',
})
export class CardComponent {}
