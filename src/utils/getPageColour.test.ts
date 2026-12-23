import { describe, expect, test } from 'bun:test';
import { getPageColour } from './getPageColour';

describe('getPageColour', () => {
  test('gives each tab its own colour', () => {
    expect(getPageColour('/')).toBe('ranking');
    expect(getPageColour('/tournaments')).toBe('tournaments');
    expect(getPageColour('/ladder')).toBe('ladder');
    expect(getPageColour('/players')).toBe('players');
  });

  test('gives a page under a tab the colour of that tab', () => {
    expect(getPageColour('/tournaments/[id]')).toBe('tournaments');
    expect(getPageColour('/tournaments/create')).toBe('tournaments');
    expect(getPageColour('/rules')).toBe('tournaments');
    expect(getPageColour('/ladder/matches/create')).toBe('ladder');
    expect(getPageColour('/ladder/rules')).toBe('ladder');
  });

  test('leaves the error pages neutral', () => {
    expect(getPageColour('/404')).toBeUndefined();
    expect(getPageColour('/_error')).toBeUndefined();
  });
});
