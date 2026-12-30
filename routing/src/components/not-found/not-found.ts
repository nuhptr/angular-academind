import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/**
 * Fallback 404 view matched by the wildcard route when no path matches.
 */
@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  templateUrl: './not-found.html',
})
export class NotFoundComponent {}
