import { Component } from '@angular/core';

import { ButtonComponent } from '../button/button';

/**
 * Top navigation header showcasing attribute-selector `button[appButton]`
 * with custom projected icon content via `ngProjectAs`.
 */
@Component({
  selector: 'app-header',
  imports: [ButtonComponent],
  templateUrl: './header.html',
})
export class HeaderComponent {}
