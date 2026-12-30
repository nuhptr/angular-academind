import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent, UsersComponent } from '@/components';

/**
 * Root shell layout combining the persistent header, user sidebar, and primary RouterOutlet.
 */
@Component({
  selector: 'app-root',
  imports: [HeaderComponent, UsersComponent, RouterOutlet],
  templateUrl: './app.html',
})
export class AppComponent {}
