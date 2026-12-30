import { Component, computed, input, output } from '@angular/core';

import { User } from '../../models/user';
import { CardComponent } from '../shared/card/card';

/**
 * Displays a selectable user button with avatar and active selection styling,
 * emitting the user's identifier when clicked.
 */
@Component({
  selector: 'app-user',
  imports: [CardComponent],
  templateUrl: './user.html',
})
export class UserComponent {
  readonly user = input.required<User>();
  readonly selected = input.required<boolean>();
  readonly select = output<string>();

  readonly imagePath = computed(() => 'assets/users/' + this.user().avatar);

  /**
   * Notifies the parent container that this user has been selected.
   */
  onSelectUser(): void {
    this.select.emit(this.user().id);
  }
}
