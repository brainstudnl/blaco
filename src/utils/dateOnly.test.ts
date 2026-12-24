import { describe, expect, test } from 'bun:test';
import { formatDay, parseDateOnly, toDateOnly } from './dateOnly';

test('toDateOnly writes the local day with leading zeros', () => {
  expect(toDateOnly(new Date(2026, 0, 5, 23, 59))).toBe('2026-01-05');
  expect(toDateOnly(new Date(2026, 11, 23, 0, 0))).toBe('2026-12-23');
});

describe('parseDateOnly', () => {
  test('reads a day as midnight UTC', () => {
    expect(parseDateOnly('2026-12-23')).toEqual(
      new Date(Date.UTC(2026, 11, 23)),
    );
  });

  test.each([
    '',
    '23-12-2026',
    '2026-12-23T10:00:00Z',
    '2026-02-30',
    '2026-13-01',
    '2026-1-5',
    20261223,
    null,
    undefined,
  ])('refuses %p', (text) => {
    expect(parseDateOnly(text)).toBeNull();
  });
});

test('formatDay writes the day in Dutch, whatever the time zone', () => {
  expect(formatDay('2026-12-23')).toBe('23 december 2026');
  expect(formatDay('2027-01-01')).toBe('1 januari 2027');
});
