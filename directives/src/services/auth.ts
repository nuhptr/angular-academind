import { Injectable, signal } from '@angular/core';

import type { Permission } from '@/models';

/**
 * Manages simulated authentication state and active user permissions via Signals.
 */
@Injectable({
  providedIn: 'root',
})
export class AuthService {
  readonly activePermission = signal<Permission>('guest');

  /**
   * Evaluates user credentials and updates the active permission level accordingly.
   */
  authenticate(email: string, password: string): void {
    const normalizedEmail = email.trim().toLowerCase();

    if (normalizedEmail === 'admin@example.com' && password === 'admin') {
      this.activePermission.set('admin');
      return;
    }

    if (normalizedEmail === 'user@example.com' && password === 'user') {
      this.activePermission.set('user');
      return;
    }

    this.activePermission.set('guest');
  }

  /**
   * Resets the current user session back to the default guest permission.
   */
  logout(): void {
    this.activePermission.set('guest');
  }
}
