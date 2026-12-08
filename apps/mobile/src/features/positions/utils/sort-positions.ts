import type { Position } from '@portfolio-tracker/shared';

export type SortCriterion =
  | 'VALUE_DESC'
  | 'VALUE_ASC'
  | 'QUANTITY_DESC'
  | 'QUANTITY_ASC';

export function sortPositions(
  positions: Position[],
  criterion: SortCriterion,
): Position[] {
  const copy = [...positions];
  switch (criterion) {
    case 'VALUE_DESC':
      return copy.sort((a, b) => b.value - a.value);
    case 'VALUE_ASC':
      return copy.sort((a, b) => a.value - b.value);
    case 'QUANTITY_DESC':
      return copy.sort((a, b) => b.quantity - a.quantity);
    case 'QUANTITY_ASC':
      return copy.sort((a, b) => a.quantity - b.quantity);
    default:
      return copy;
  }
}
