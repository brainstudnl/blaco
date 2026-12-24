import { describe, expect, test } from 'bun:test';
import { getDefenders, isFinishedScore, isWinningScore } from './ladder';

const player = (id: number, level: number) => ({ id, level });
const ids = (players: { id: number }[]) => players.map(({ id }) => id);

describe('getDefenders', () => {
  const ladder = [
    player(1, 1),
    player(2, 2),
    player(3, 2),
    player(4, 3),
    player(5, 3),
    player(6, 3),
  ];

  test('offers the players one level above the challenger', () => {
    expect(ids(getDefenders(4, ladder))).toEqual([2, 3]);
    expect(ids(getDefenders(2, ladder))).toEqual([1]);
  });

  test('offers nobody to the player at the top', () => {
    expect(getDefenders(1, ladder)).toEqual([]);
  });

  test('skips empty levels, so a new player at the bottom can start', () => {
    expect(ids(getDefenders(7, [...ladder, player(7, 10)]))).toEqual([4, 5, 6]);
  });

  test('lets anyone play anyone while everyone stands on the bottom level', () => {
    const fresh = [player(1, 10), player(2, 10), player(3, 10)];

    expect(ids(getDefenders(2, fresh))).toEqual([1, 3]);
  });

  test('offers nobody to players who share the top level', () => {
    expect(getDefenders(1, [player(1, 4), player(2, 4), player(3, 5)])).toEqual(
      [],
    );
  });

  test.each([[null], [99]])('offers nobody to unknown challenger %p', (id) => {
    expect(getDefenders(id, ladder)).toEqual([]);
  });
});

describe('isFinishedScore', () => {
  test.each([
    [10, 0],
    [10, 9],
    [3, 10],
  ])('accepts %i-%i', (challenger, defender) => {
    expect(isFinishedScore(challenger, defender, 10)).toBe(true);
  });

  test.each([
    [9, 8],
    [10, 10],
    [11, 10],
    [10, -1],
    [10, 4.5],
    [Number.NaN, 10],
  ])('rejects %p-%p', (challenger, defender) => {
    expect(isFinishedScore(challenger, defender, 10)).toBe(false);
  });

  test('follows the winning score of the ladder', () => {
    expect(isFinishedScore(21, 19, 21)).toBe(true);
    expect(isFinishedScore(10, 4, 21)).toBe(false);
    expect(isFinishedScore(3, 1, 3)).toBe(true);
  });
});

describe('isWinningScore', () => {
  test.each([[1], [10], [99]])('accepts %i', (value) => {
    expect(isWinningScore(value)).toBe(true);
  });

  test.each([[0], [100], [2.5], ['10'], [null], [Number.NaN]])(
    'rejects %p',
    (value) => {
      expect(isWinningScore(value)).toBe(false);
    },
  );
});
