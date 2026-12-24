export type TPageColour = 'ranking' | 'tournaments' | 'ladder' | 'players';

/**
 * The page colour of a route, as the value of "data-page". A route without one
 * is on the neutral page.
 */
export function getPageColour(route: string): TPageColour | undefined {
  if (route === '/') return 'ranking';
  if (route.startsWith('/tournaments') || route === '/rules') {
    return 'tournaments';
  }
  if (route.startsWith('/ladder')) return 'ladder';
  if (route === '/players') return 'players';
}
