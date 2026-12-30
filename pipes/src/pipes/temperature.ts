import { Pipe, PipeTransform } from '@angular/core';

import type { TemperatureUnit } from '@/models';

/**
 * Pure pipe that converts and formats temperature values between Celsius and Fahrenheit.
 */
@Pipe({
  name: 'temp',
})
export class TemperaturePipe implements PipeTransform {
  /**
   * Converts a numeric or string temperature value from inputType to outputType
   * and returns a formatted string with two decimals and the target unit symbol.
   */
  transform(
    value: string | number | null,
    inputType: TemperatureUnit,
    outputType?: TemperatureUnit,
  ): string | null {
    if (value === null) {
      return null;
    }

    const numericValue = typeof value === 'string' ? parseFloat(value) : value;
    const targetUnit = outputType ?? inputType;
    const convertedValue = this.convertTemperature(
      numericValue,
      inputType,
      targetUnit,
    );
    const unitSymbol = targetUnit === 'cel' ? '°C' : '°F';

    return `${convertedValue.toFixed(2)} ${unitSymbol}`;
  }

  private convertTemperature(
    numericValue: number,
    inputType: TemperatureUnit,
    targetUnit: TemperatureUnit,
  ): number {
    if (inputType === 'cel' && targetUnit === 'fah') {
      return numericValue * (9 / 5) + 32;
    }

    if (inputType === 'fah' && targetUnit === 'cel') {
      return (numericValue - 32) * (5 / 9);
    }

    return numericValue;
  }
}
