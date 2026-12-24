import classNames from 'classnames/bind';
import type {
  GetServerSidePropsResult,
  InferGetServerSidePropsType,
} from 'next';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { Button } from 'primereact/button';
import { Calendar } from 'primereact/calendar';
import { Dropdown } from 'primereact/dropdown';
import { InputNumber } from 'primereact/inputnumber';
import { InputText } from 'primereact/inputtext';
import { MultiSelect } from 'primereact/multiselect';
import { FormEvent, KeyboardEvent, MouseEvent, useRef, useState } from 'react';
import { EmptyState } from '@blaco/components/EmptyState';
import { ErrorMessage } from '@blaco/components/ErrorMessage';
import { PageHeader } from '@blaco/components/PageHeader';
import {
  MAX_PLAYERS,
  MAX_ROUNDS,
  PLAYERS_PER_COURT,
  defaultRoundCount,
  maxCourts,
} from '@blaco/domain/americano';
import { TEAM_SIZE, roundsPerCycle } from '@blaco/domain/fixedTeams';
import {
  IScoring,
  POINT_LIMITS,
  SCORING_PRESETS,
  TScoring,
  isScoringPoints,
} from '@blaco/domain/scoring';
import { DEFAULT_VENUE, TVenue, VENUES, capitalize } from '@blaco/domain/venue';
import { IPlayer, listPlayers } from '@blaco/services/PlayerService';
import { toDateOnly } from '@blaco/utils/dateOnly';
import { formatCount, pluralize } from '@blaco/utils/formatCount';
import { describeScoring, formatScoring } from '@blaco/utils/formatScoring';
import { sendJson } from '@blaco/utils/sendJson';
import { useRetryFocus } from '@blaco/utils/useRetryFocus';
import styles from './TournamentCreate.module.css';

const cx = classNames.bind(styles);

const VENUE_OPTIONS = (Object.keys(VENUES) as TVenue[]).map((venue) => ({
  label: capitalize(VENUES[venue].plural),
  value: venue,
}));

/** How the teams are made. The two fixed ways give the same format. */
type TTeamMaking = 'ROTATING' | 'DRAWN' | 'CHOSEN';

const TEAM_MAKING: Record<TTeamMaking, { label: string; help: string }> = {
  ROTATING: {
    label: 'Wisselende partners',
    help: 'Een Americano: elke ronde speel je met een andere partner en de punten die je scoort, tellen voor jezelf.',
  },
  DRAWN: {
    label: 'Vaste teams, geloot',
    help: 'De app loot teams van twee. Elk team speelt tegen alle andere teams.',
  },
  CHOSEN: {
    label: 'Vaste teams, zelf gekozen',
    help: 'Je stelt zelf teams van twee samen. Elk team speelt tegen alle andere teams.',
  },
};

const TEAM_MAKING_OPTIONS = (Object.keys(TEAM_MAKING) as TTeamMaking[]).map(
  (value) => ({ label: TEAM_MAKING[value].label, value }),
);

/** The choice after the presets: the user sets the rule and the points. */
const CUSTOM = 'CUSTOM';
const DEFAULT_PRESET = SCORING_PRESETS.findIndex(
  ({ scoring, points }) => scoring === 'TOTAL' && points === 24,
);

const SCORING_OPTIONS: { label: string; value: number | typeof CUSTOM }[] = [
  ...SCORING_PRESETS.map((preset, index) => ({
    label: formatScoring(preset),
    value: index,
  })),
  { label: 'Zelf instellen', value: CUSTOM },
];

const RULE_OPTIONS: { label: string; value: TScoring }[] = [
  { label: 'Punten verdelen', value: 'TOTAL' },
  { label: 'Eerste tot', value: 'FIRST_TO' },
  { label: 'Vrije uitslag', value: 'FREE' },
];

export default function CreateTournament({
  players,
}: InferGetServerSidePropsType<typeof getServerSideProps>) {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const playersRef = useRef<MultiSelect>(null);
  const [name, setName] = useState('');
  const [startsOn, setStartsOn] = useState<Date | null>(() => new Date());
  const [playerIds, setPlayerIds] = useState<number[]>([]);
  const [scoringChoice, setScoringChoice] = useState<number | typeof CUSTOM>(
    DEFAULT_PRESET,
  );
  const [customRule, setCustomRule] = useState<TScoring>('TOTAL');
  const [customPoints, setCustomPoints] = useState<number | null>(24);
  const [venue, setVenue] = useState<TVenue>(DEFAULT_VENUE);
  const [teamMaking, setTeamMaking] = useState<TTeamMaking>('ROTATING');
  // The order of the hand-picked teams: two players in a row are a team.
  const [teamOrder, setTeamOrder] = useState<number[]>([]);
  // Courts and rounds follow the number of players until the user sets them.
  const [chosenCourts, setChosenCourts] = useState<number | null>(null);
  const [chosenRounds, setChosenRounds] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useRetryFocus(formRef, !!error);

  const courtLimit = Math.max(maxCourts(playerIds.length), 1);
  const courts = Math.min(chosenCourts ?? courtLimit, courtLimit);
  const hasFixedTeams = teamMaking !== 'ROTATING';
  const isCustom = scoringChoice === CUSTOM;
  // No scoring while the points the user typed do not fit the rule.
  const scoring: IScoring | null = !isCustom
    ? SCORING_PRESETS[scoringChoice]
    : customRule === 'FREE'
      ? { scoring: 'FREE', points: 0 }
      : isScoringPoints(customRule, customPoints)
        ? { scoring: customRule, points: customPoints! }
        : null;
  const hasEnoughPlayers = playerIds.length >= PLAYERS_PER_COURT;
  const canFormTeams = !hasFixedTeams || playerIds.length % TEAM_SIZE === 0;
  const rounds = chosenRounds ?? suggestRounds();
  const resting = Math.max(playerIds.length - courts * PLAYERS_PER_COURT, 0);
  const canSave =
    !!name.trim() &&
    hasEnoughPlayers &&
    canFormTeams &&
    scoring !== null &&
    startsOn !== null &&
    !saving;

  // Players keep their place in a team; new ones join at the end.
  const seats = [
    ...teamOrder.filter((id) => playerIds.includes(id)),
    ...playerIds.filter((id) => !teamOrder.includes(id)),
  ];
  const teams = Array.from(
    { length: Math.floor(seats.length / TEAM_SIZE) },
    (_, team) => seats.slice(team * TEAM_SIZE, (team + 1) * TEAM_SIZE),
  );
  const showTeams = teamMaking === 'CHOSEN' && hasEnoughPlayers && canFormTeams;
  const playerNames = new Map(players.map(({ id, name }) => [id, name]));

  /** The rounds after which everyone has met: partners, or the other teams. */
  function suggestRounds() {
    if (!hasEnoughPlayers || !canFormTeams) return 3;
    if (!hasFixedTeams) return defaultRoundCount(playerIds.length, courts);

    return Math.min(
      roundsPerCycle(playerIds.length / TEAM_SIZE, courts),
      MAX_ROUNDS,
    );
  }

  /** Puts a player on a seat. Whoever sat there takes the player's old seat. */
  function seatPlayer(seat: number, playerId: number) {
    const next = [...seats];
    const from = next.indexOf(playerId);
    [next[seat], next[from]] = [next[from], next[seat]];
    setTeamOrder(next);
  }

  /** PrimeReact only closes the list on Escape while the field has focus. */
  function closePlayersOnEscape(event: KeyboardEvent) {
    if (event.key !== 'Escape') return;

    playersRef.current?.hide();
    playersRef.current?.focus();
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSave) return;

    setSaving(true);
    setError(null);

    try {
      const { id } = await sendJson<{ id: number }>(
        '/api/tournaments',
        'POST',
        {
          name,
          startsOn: toDateOnly(startsOn!),
          playerIds,
          courts,
          venue,
          rounds,
          scoring: scoring!.scoring,
          pointsPerMatch: scoring!.points,
          format: hasFixedTeams ? 'FIXED_TEAMS' : 'AMERICANO',
          teams: teamMaking === 'CHOSEN' ? teams : undefined,
        },
      );
      await router.push(`/tournaments/${id}`);
    } catch (caught) {
      setError((caught as Error).message);
      setSaving(false);
    }
  }

  return (
    <>
      <Head>
        <title>Nieuw toernooi | Blaco</title>
      </Head>
      <PageHeader
        title="Nieuw toernooi"
        links={[{ href: '/rules', label: 'Spelregels' }]}
      >
        <p>
          Kies wie er meedoen en hoe de teams worden gemaakt. De app maakt het
          speelschema.
        </p>
      </PageHeader>

      {players.length < PLAYERS_PER_COURT ? (
        <EmptyState
          link={{ href: '/players', label: 'Voeg eerst spelers toe' }}
        >
          Een toernooi heeft minimaal {PLAYERS_PER_COURT} spelers nodig.
        </EmptyState>
      ) : (
        <form ref={formRef} className={cx(styles.form)} onSubmit={handleSubmit}>
          <div className={cx(styles.group)}>
            <label htmlFor="name">Naam</label>
            <InputText
              id="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Vrijdagmiddagtoernooi"
              maxLength={255}
              autoComplete="off"
              required
            />
          </div>

          <div className={cx(styles.group)}>
            <label htmlFor="starts-on">Startdatum</label>
            <Calendar
              inputId="starts-on"
              value={startsOn}
              onChange={(event) => setStartsOn(event.value ?? null)}
              dateFormat="dd-mm-yy"
              placeholder="dd-mm-jjjj"
            />
          </div>

          <div className={cx(styles.group, styles.full)}>
            <label htmlFor="players">Spelers</label>
            <MultiSelect
              ref={playersRef}
              inputId="players"
              value={playerIds}
              onChange={(event) => setPlayerIds(event.value)}
              options={players}
              optionLabel="name"
              optionValue="id"
              itemTemplate={(player: IPlayer) => (
                <span key={player.id} ref={nameCheckbox}>
                  {player.name}
                </span>
              )}
              display="chip"
              filter={players.length > 8}
              filterPlaceholder="Zoek op naam"
              pt={{
                panel: {
                  onKeyDown: closePlayersOnEscape,
                  onClickCapture: syncCheckboxes,
                },
                filterInput: { root: { 'aria-label': 'Zoek op naam' } },
                headerCheckbox: {
                  input: { 'aria-label': 'Alle spelers kiezen' },
                },
              }}
              selectionLimit={MAX_PLAYERS}
              placeholder="Kies minimaal 4 spelers"
              aria-describedby="players-help"
            />
            <small id="players-help" className={cx(styles.help)}>
              {canFormTeams
                ? describePlayers(playerIds.length, courts, resting, venue)
                : `${formatCount(playerIds.length, 'speler', 'spelers')} gekozen.`}
            </small>
          </div>

          <div className={cx(styles.group, styles.full)}>
            <label htmlFor="team-making">Teams</label>
            <Dropdown
              inputId="team-making"
              value={teamMaking}
              onChange={(event) => setTeamMaking(event.value)}
              options={TEAM_MAKING_OPTIONS}
              checkmark
              aria-describedby="team-making-help"
            />
            <small id="team-making-help" className={cx(styles.help)}>
              {TEAM_MAKING[teamMaking].help}
            </small>
          </div>

          {canFormTeams ? null : (
            <ErrorMessage className={cx(styles.notice, styles.full)} polite>
              Vaste teams zijn met een even aantal spelers. Kies een speler
              erbij of haal er een weg.
            </ErrorMessage>
          )}

          {showTeams ? (
            <div className={cx(styles.teams, styles.full)}>
              {teams.map((team, index) => (
                <fieldset key={index} className={cx(styles.team)}>
                  <legend>Team {index + 1}</legend>
                  {team.map((playerId, place) => (
                    <Dropdown
                      key={place}
                      value={playerId}
                      onChange={(event) =>
                        seatPlayer(index * TEAM_SIZE + place, event.value)
                      }
                      options={seats.map((id) => ({
                        label: playerNames.get(id),
                        value: id,
                      }))}
                      checkmark
                      aria-label={`Team ${index + 1}, speler ${place + 1}`}
                    />
                  ))}
                </fieldset>
              ))}
            </div>
          ) : null}

          <div className={cx(styles.group)}>
            <label htmlFor="venue">Jullie spelen op</label>
            <Dropdown
              inputId="venue"
              value={venue}
              onChange={(event) => setVenue(event.value)}
              options={VENUE_OPTIONS}
              checkmark
            />
          </div>

          <div className={cx(styles.group)}>
            <label htmlFor="courts">{capitalize(VENUES[venue].plural)}</label>
            <InputNumber
              inputId="courts"
              value={courts}
              onValueChange={(event) => setChosenCourts(event.value ?? null)}
              min={1}
              max={courtLimit}
              showButtons
              buttonLayout="horizontal"
              incrementButtonIcon="pi pi-plus"
              decrementButtonIcon="pi pi-minus"
              disabled={courtLimit === 1}
            />
          </div>

          <div className={cx(styles.group)}>
            <label htmlFor="rounds">Rondes</label>
            <InputNumber
              inputId="rounds"
              value={rounds}
              onValueChange={(event) => setChosenRounds(event.value ?? null)}
              min={1}
              max={MAX_ROUNDS}
              showButtons
              buttonLayout="horizontal"
              incrementButtonIcon="pi pi-plus"
              decrementButtonIcon="pi pi-minus"
            />
          </div>

          <div className={cx(styles.group)}>
            <label htmlFor="scoring">Telling</label>
            <Dropdown
              inputId="scoring"
              value={scoringChoice}
              onChange={(event) => setScoringChoice(event.value)}
              options={SCORING_OPTIONS}
              checkmark
              aria-describedby="scoring-help"
            />
            {isCustom ? null : (
              <small id="scoring-help" className={cx(styles.help)}>
                {describeScoring(scoring!)}
              </small>
            )}
          </div>

          {isCustom ? (
            <fieldset className={cx(styles.custom, styles.full)}>
              <legend className="p-hidden-accessible">Telling instellen</legend>
              <div className={cx(styles.group)}>
                <label htmlFor="scoring-rule">Regel</label>
                <Dropdown
                  inputId="scoring-rule"
                  value={customRule}
                  onChange={(event) => setCustomRule(event.value)}
                  options={RULE_OPTIONS}
                  checkmark
                />
              </div>
              {customRule === 'FREE' ? null : (
                <div className={cx(styles.group)}>
                  <label htmlFor="scoring-points">Punten</label>
                  <InputNumber
                    inputId="scoring-points"
                    value={customPoints}
                    onValueChange={(event) =>
                      setCustomPoints(event.value ?? null)
                    }
                    min={POINT_LIMITS[customRule].min}
                    max={POINT_LIMITS[customRule].max}
                    showButtons
                    buttonLayout="horizontal"
                    incrementButtonIcon="pi pi-plus"
                    decrementButtonIcon="pi pi-minus"
                  />
                </div>
              )}
              <small id="scoring-help" className={cx(styles.help, styles.full)}>
                {scoring
                  ? describeScoring(scoring)
                  : `Vul een aantal punten in van ${POINT_LIMITS[customRule].min} tot ${POINT_LIMITS[customRule].max}.`}
              </small>
            </fieldset>
          ) : null}

          {error ? (
            <ErrorMessage className={cx(styles.full)}>{error}</ErrorMessage>
          ) : null}

          <div className={cx(styles.buttons, styles.full)}>
            <Button
              type="button"
              label="Annuleren"
              link
              disabled={saving}
              onClick={() => router.push('/tournaments')}
            />
            <Button
              type="submit"
              label="Toernooi starten"
              disabled={!canSave}
              loading={saving}
            />
          </div>
        </form>
      )}
    </>
  );
}

/**
 * PrimeReact gives the checkbox in an option no name of its own. The option gets
 * the same name, otherwise it would count the checkbox and the text as two.
 */
function nameCheckbox(label: HTMLElement | null) {
  const option = label?.closest('li');
  if (!label || !option) return;

  const name = label.textContent ?? '';
  option.setAttribute('aria-label', name);
  option.querySelector('input')?.setAttribute('aria-label', name);
}

/**
 * An option cancels its click, after which the browser puts back the old state
 * of the checkbox. A screen reader would then say the opposite of the row.
 */
function syncCheckboxes(event: MouseEvent<HTMLElement>) {
  const panel = event.currentTarget;

  setTimeout(() => {
    panel.querySelectorAll('li[role="option"]').forEach((option) => {
      const checkbox = option.querySelector('input');
      if (checkbox)
        checkbox.checked = option.getAttribute('aria-selected') === 'true';
    });
  });
}

function describePlayers(
  count: number,
  courts: number,
  resting: number,
  venue: TVenue,
) {
  if (count < PLAYERS_PER_COURT) {
    return `${count} van minimaal ${PLAYERS_PER_COURT} spelers gekozen.`;
  }

  const { singular, plural } = VENUES[venue];
  const onCourts = `${formatCount(count, 'speler', 'spelers')} op ${formatCount(courts, singular, plural)}`;
  if (resting === 0) return `${onCourts}: iedereen speelt elke ronde.`;

  return `${onCourts}: elke ronde ${pluralize(resting, 'rust', 'rusten')} ${formatCount(resting, 'speler', 'spelers')}.`;
}

export async function getServerSideProps(): Promise<
  GetServerSidePropsResult<{ players: IPlayer[] }>
> {
  return { props: { players: await listPlayers() } };
}
