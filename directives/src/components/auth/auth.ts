import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { LogDirective } from '@/directives';
import { AuthService } from '@/services';

/**
 * Authentication form component allowing users to switch between admin, user,
 * and guest permission levels to test structural directives.
 */
@Component({
  selector: 'app-auth',
  imports: [FormsModule],
  templateUrl: './auth.html',
  hostDirectives: [LogDirective],
})
export class AuthComponent {
  readonly email = signal('');
  readonly password = signal('');

  private readonly authService = inject(AuthService);

  readonly activePermission = this.authService.activePermission;

  /**
   * Submits entered credentials to AuthService to update active permissions.
   */
  onSubmit(): void {
    this.authService.authenticate(this.email(), this.password());
  }

  /**
   * Logs out the current user and clears the email and password fields.
   */
  onLogout(): void {
    this.authService.logout();
    this.email.set('');
    this.password.set('');
  }
}
