import { Pipe, PipeTransform } from '@angular/core';

import type { SortDirection } from '@/models';

/**
 * Pure pipe that returns a new sorted copy of a string or number array
 * without mutating the original input reference.
 */
@Pipe({
  name: 'sort',
})
export class SortPipe implements PipeTransform {
  /**
   * Sorts the provided array in ascending or descending order and returns a new array.
   */
  transform<ItemType extends string | number>(
    items: readonly ItemType[],
    direction: SortDirection = 'asc',
  ): ItemType[] {
    const sortedCopy = [...items];

    sortedCopy.sort((firstItem, secondItem) => {
      if (direction === 'asc') {
        return firstItem > secondItem ? 1 : -1;
      }

      return firstItem > secondItem ? -1 : 1;
    });

    return sortedCopy;
  }
}
