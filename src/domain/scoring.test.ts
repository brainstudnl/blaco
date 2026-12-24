import { describe, expect, test } from 'bun:test';
import {
  SCORING_PRESETS,
  isResult,
  isScoring,
  isScoringPoints,
  ranksByWins,
} from './scoring';

describe('isResult', () => {
  test.each([
    ['TOTAL', 24, 14, 10, true],
    ['TOTAL', 24, 12, 12, true],
    ['TOTAL', 24, 14, 9, false],
    ['FIRST_TO', 6, 6, 3, true],
    ['FIRST_TO', 6, 0, 6, true],
    ['FIRST_TO', 6, 6, 6, false],
    ['FIRST_TO', 6, 7, 5, false],
    ['FIRST_TO', 6, 5, 3, false],
    ['FREE', 0, 7, 5, true],
    ['FREE', 0, 3, 3, true],
    ['FREE', 0, 0, 0, true],
    ['FREE', 0, 100, 3, false],
    ['FREE', 0, -1, 3, false],
    ['FREE', 0, 2.5, 3, false],
  ] as const)('%s to %i: %p-%p is %p', (scoring, points, a, b, expected) => {
    expect(isResult(a, b, { scoring, points })).toBe(expected);
  });
});

describe('isScoringPoints', () => {
  test.each([
    ['TOTAL', 4, true],
    ['TOTAL', 99, true],
    ['TOTAL', 3, false],
    ['FIRST_TO', 1, true],
    ['FIRST_TO', 0, false],
    ['FIRST_TO', 100, false],
    ['FIRST_TO', 6.5, false],
    ['FIRST_TO', '6', false],
    ['FREE', 0, true],
    ['FREE', 24, false],
  ] as const)('%s with %p is %p', (scoring, points, expected) => {
    expect(isScoringPoints(scoring, points)).toBe(expected);
  });
});

test('every preset has points that fit its scoring', () => {
  for (const { scoring, points } of SCORING_PRESETS) {
    expect(isScoringPoints(scoring, points)).toBe(true);
  }
});

test('isScoring knows the three ways', () => {
  expect(isScoring('TOTAL')).toBe(true);
  expect(isScoring('FIRST_TO')).toBe(true);
  expect(isScoring('FREE')).toBe(true);
  expect(isScoring('SETS')).toBe(false);
});

test('only a shared total ranks by points', () => {
  expect(ranksByWins('TOTAL')).toBe(false);
  expect(ranksByWins('FIRST_TO')).toBe(true);
  expect(ranksByWins('FREE')).toBe(true);
});
