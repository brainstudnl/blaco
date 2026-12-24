import { expect, test } from 'bun:test';
import { describeScoring, formatScoring } from './formatScoring';

test('formatScoring names the three ways', () => {
  expect(formatScoring({ scoring: 'TOTAL', points: 24 })).toBe(
    '24 punten verdelen',
  );
  expect(formatScoring({ scoring: 'FIRST_TO', points: 6 })).toBe(
    'Eerste tot 6',
  );
  expect(formatScoring({ scoring: 'FREE', points: 0 })).toBe('Vrije uitslag');
});

test('describeScoring mentions the number of points', () => {
  expect(describeScoring({ scoring: 'TOTAL', points: 32 })).toContain('32');
  expect(describeScoring({ scoring: 'FIRST_TO', points: 11 })).toContain('11');
});

test('describeScoring says "1 punt" for a match to one point', () => {
  expect(describeScoring({ scoring: 'FIRST_TO', points: 1 })).toContain(
    '1 punt heeft',
  );
});
