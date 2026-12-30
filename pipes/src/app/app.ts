import { DatePipe } from '@angular/common';
import { Component, signal } from '@angular/core';

import {
  CURRENT_CITY_TEMPERATURES,
  INITIAL_HISTORIC_TEMPERATURES,
} from '@/data';
import type { CityTemperature, SortDirection } from '@/models';
import { SortPipe, TemperaturePipe } from '@/pipes';

/**
 * Root component demonstrating built-in DatePipe and custom pure pipes
 * (TemperaturePipe and SortPipe) with immutable signal updates.
 */
@Component({
  selector: 'app-root',
  imports: [DatePipe, TemperaturePipe, SortPipe],
  templateUrl: './app.html',
})
export class App {
  readonly currentDate = new Date();
  readonly currentTemperatures: readonly CityTemperature[] =
    CURRENT_CITY_TEMPERATURES;
  readonly historicTemperatures = signal<number[]>([
    ...INITIAL_HISTORIC_TEMPERATURES,
  ]);
  readonly sortDirection = signal<SortDirection>('desc');

  /**
   * Replaces a single historic temperature with 18°C using a new array reference
   * so Angular's pure SortPipe re-evaluates cleanly.
   */
  onResetTemperature(targetIndex: number): void {
    this.historicTemperatures.update((previousTemperatures) =>
      previousTemperatures.map((temperature, index) =>
        index === targetIndex ? 18 : temperature,
      ),
    );
  }

  /**
   * Restores all historic temperatures back to their initial readings.
   */
  onResetAllTemperatures(): void {
    this.historicTemperatures.set([...INITIAL_HISTORIC_TEMPERATURES]);
  }

  /**
   * Toggles the active sort direction between ascending and descending order.
   */
  onToggleSortDirection(): void {
    this.sortDirection.update((previousDirection) =>
      previousDirection === 'asc' ? 'desc' : 'asc',
    );
  }
}
