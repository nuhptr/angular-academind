import type { CityTemperature } from '@/models';

/**
 * Sample current city temperatures in Celsius for demonstrating TemperaturePipe.
 */
export const CURRENT_CITY_TEMPERATURES: readonly CityTemperature[] = [
  { city: 'New York', celsiusValue: 4.2749812 },
  { city: 'Berlin', celsiusValue: 11.425321 },
  { city: 'Paris', celsiusValue: 18.121895 },
  { city: 'Chicago', celsiusValue: 19.775234 },
];

/**
 * Initial list of historic temperature readings in Celsius for demonstrating SortPipe.
 */
export const INITIAL_HISTORIC_TEMPERATURES: readonly number[] = [
  25, 37, 19, -4, 28, 21, 19, 28, 33, 31, 9, 11, 5, -12, -5,
];
