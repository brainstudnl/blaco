import type { IScoring } from '@blaco/domain/scoring';
import { formatCount } from './formatCount';

/** The way of scoring as a choice in a list: "24 punten verdelen". */
export function formatScoring({ scoring, points }: IScoring): string {
  if (scoring === 'TOTAL') return `${points} punten verdelen`;
  if (scoring === 'FIRST_TO') return `Eerste tot ${points}`;

  return 'Vrije uitslag';
}

/** One sentence that says when a match is over and what counts. */
export function describeScoring({ scoring, points }: IScoring): string {
  if (scoring === 'TOTAL') {
    return `Jullie spelen tot alle ${points} punten verdeeld zijn. De twee uitslagen zijn samen ${points}.`;
  }
  if (scoring === 'FIRST_TO') {
    return `Wie als eerste ${formatCount(points, 'punt', 'punten')} heeft, wint de wedstrijd. De stand telt eerst de gewonnen wedstrijden.`;
  }

  return 'Elke uitslag kan, ook een gelijkspel. De stand telt eerst de gewonnen wedstrijden.';
}
