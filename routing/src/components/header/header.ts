import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/**
 * Displays the top application banner with a home navigation link.
 */
@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
})
export class HeaderComponent {}
