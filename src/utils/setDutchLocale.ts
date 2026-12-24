import {
  LocaleOptions,
  addLocale,
  locale,
  localeOptions,
} from 'primereact/api';

/** Selects Dutch for the texts inside PrimeReact components. */
export function setDutchLocale() {
  const english = localeOptions('en') as LocaleOptions & { aria: object };
  // PrimeReact reads "emptySearchMessage", which its type leaves out.
  const dutch: Partial<LocaleOptions> & Record<string, unknown> = {
    emptyMessage: 'Er zijn nog geen spelers. Voeg ze toe bij Spelers.',
    emptyFilterMessage: 'Niemand gevonden. Probeer een andere naam.',
    emptySearchMessage: 'Niemand gevonden. Probeer een andere naam.',
    emptySelectionMessage: 'Nog niemand gekozen. Kies minimaal 4 spelers.',
    selectionMessage: '{0} gekozen',
    searchMessage: '{0} gevonden',
    close: 'Sluiten',
    clear: 'Wissen',
    today: 'Vandaag',
    chooseDate: 'Kies een datum',
    chooseMonth: 'Kies een maand',
    chooseYear: 'Kies een jaar',
    prevMonth: 'Vorige maand',
    nextMonth: 'Volgende maand',
    prevYear: 'Vorig jaar',
    nextYear: 'Volgend jaar',
    prevDecade: 'Vorige tien jaar',
    nextDecade: 'Volgende tien jaar',
    prevHour: 'Een uur eerder',
    nextHour: 'Een uur later',
    prevMinute: 'Een minuut eerder',
    nextMinute: 'Een minuut later',
    monthNames: [
      'januari',
      'februari',
      'maart',
      'april',
      'mei',
      'juni',
      'juli',
      'augustus',
      'september',
      'oktober',
      'november',
      'december',
    ],
    monthNamesShort: [
      'jan',
      'feb',
      'mrt',
      'apr',
      'mei',
      'jun',
      'jul',
      'aug',
      'sep',
      'okt',
      'nov',
      'dec',
    ],
    dayNames: [
      'zondag',
      'maandag',
      'dinsdag',
      'woensdag',
      'donderdag',
      'vrijdag',
      'zaterdag',
    ],
    dayNamesShort: ['zo', 'ma', 'di', 'wo', 'do', 'vr', 'za'],
    dayNamesMin: ['zo', 'ma', 'di', 'wo', 'do', 'vr', 'za'],
    firstDayOfWeek: 1,
    weekHeader: 'Wk',
    // Replaced as a whole, so the English entries come along.
    aria: { ...english.aria, close: 'Sluiten' },
  };
  addLocale('nl', dutch as LocaleOptions);
  locale('nl');
}
