/**
 * Supported temperature scales for TemperaturePipe conversion and formatting.
 */
export type TemperatureUnit = 'cel' | 'fah';

/**
 * Supported ordering directions for SortPipe.
 */
export type SortDirection = 'asc' | 'desc';

/**
 * Represents a city's current temperature reading for display.
 */
export interface CityTemperature {
  city: string;
  celsiusValue: number;
}
