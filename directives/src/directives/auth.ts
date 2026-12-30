import {
  Directive,
  TemplateRef,
  ViewContainerRef,
  effect,
  inject,
  input,
} from '@angular/core';

import type { Permission } from '@/models';
import { AuthService } from '@/services';

/**
 * Structural directive that conditionally renders its host template only when
 * the active user permission matches the required permission level.
 */
@Directive({
  selector: '[appAuth]',
})
export class AuthDirective {
  readonly userType = input.required<Permission>({ alias: 'appAuth' });

  private readonly authService = inject(AuthService);
  private readonly templateRef = inject(TemplateRef);
  private readonly viewContainerRef = inject(ViewContainerRef);

  constructor() {
    effect(() => {
      const hasMatchingPermission =
        this.authService.activePermission() === this.userType();

      this.viewContainerRef.clear();

      if (hasMatchingPermission) {
        this.viewContainerRef.createEmbeddedView(this.templateRef);
      }
    });
  }
}
