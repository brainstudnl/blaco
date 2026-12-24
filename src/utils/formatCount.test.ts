import { describe, expect, test } from 'bun:test';
import { formatCount, pluralize } from './formatCount';

describe('formatCount', () => {
  test('uses the singular for exactly 1', () => {
    expect(formatCount(1, 'baan', 'banen')).toBe('1 baan');
  });

  test('uses the plural for every other number, also 0', () => {
    expect(formatCount(0, 'speler', 'spelers')).toBe('0 spelers');
    expect(formatCount(9, 'speler', 'spelers')).toBe('9 spelers');
  });

  test('can pick a word on its own', () => {
    expect(pluralize(1, 'rust', 'rusten')).toBe('rust');
    expect(pluralize(3, 'rust', 'rusten')).toBe('rusten');
  });
});
