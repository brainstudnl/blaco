import { describe, expect, test } from 'bun:test';
import { capitalize, isVenue } from './venue';

describe('isVenue', () => {
  test.each([['COURT'], ['TABLE'], ['FIELD'], ['BOARD']])(
    'accepts %s',
    (value) => {
      expect(isVenue(value)).toBe(true);
    },
  );

  test.each([['baan'], ['toString'], [''], [1], [null], [undefined]])(
    'rejects %p',
    (value) => {
      expect(isVenue(value)).toBe(false);
    },
  );
});

test('capitalize starts a word with a capital', () => {
  expect(capitalize('tafels')).toBe('Tafels');
});
