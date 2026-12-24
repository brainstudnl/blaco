export type TSection = 'padel' | 'foosball' | 'neutral';

/** The sport section of a route, which picks the accent colour. */
export function getSection(route: string): TSection {
  if (route.startsWith('/ladder')) return 'foosball';
  if (['/players', '/404', '/500', '/_error'].includes(route)) return 'neutral';
  return 'padel';
}
