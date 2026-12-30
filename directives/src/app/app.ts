import { Component, computed, inject } from '@angular/core';

import { AuthComponent, LearningResourcesComponent } from '@/components';
import { AuthDirective, LogDirective } from '@/directives';
import { AuthService } from '@/services';

/**
 * Root component demonstrating custom attribute, host, and structural directives.
 */
@Component({
  selector: 'app-root',
  imports: [
    AuthComponent,
    LearningResourcesComponent,
    AuthDirective,
    LogDirective,
  ],
  templateUrl: './app.html',
})
export class App {
  private readonly authService = inject(AuthService);

  readonly isAdmin = computed(
    () => this.authService.activePermission() === 'admin',
  );
}
