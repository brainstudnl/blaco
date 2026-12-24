import { describe, expect, test } from 'bun:test';
import { parseDateTime } from './parseDateTime';

describe('parseDateTime', () => {
  test('reads a day, month, year and time', () => {
    expect(parseDateTime('23-12-2026 16:30')).toEqual(
      new Date(2026, 11, 23, 16, 30),
    );
  });

  test.each([
    '',
    '23-12-2026',
    '23 december 2026 16:30',
    '31-02-2026 16:30',
    '23-13-2026 16:30',
    '23-12-26 16:30',
    '23-12-2026 24:00',
    '23-12-2026 16:60',
    '23-12-2026 16:30 uur',
  ])('refuses "%s"', (text) => {
    expect(parseDateTime(text)).toBeNull();
  });
});
