import classNames from 'classnames/bind';
import type {
  GetServerSidePropsResult,
  InferGetServerSidePropsType,
} from 'next';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { Button } from 'primereact/button';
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
import { DEFAULT_VENUE, TVenue, VENUES, capitalize } from '@blaco/domain/venue';
import { IPlayer, listPlayers } from '@blaco/services/PlayerService';
import { formatCount, pluralize } from '@blaco/utils/formatCount';
import { sendJson } from '@blaco/utils/sendJson';
import { useRetryFocus } from '@blaco/utils/useRetryFocus';
import styles from './TournamentCreate.module.css';

const cx = classNames.bind(styles);

const POINTS_OPTIONS = [16, 21, 24, 32].map((points) => ({
  label: `${points} punten`,
  value: points,
}));

const VENUE_OPTIONS = (Object.keys(VENUES) as TVenue[]).map((venue) => ({
  label: capitalize(VENUES[venue].plural),
  value: venue,
}));

export default function CreateTournament({
  players,
}: InferGetServerSidePropsType<typeof getServerSideProps>) {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const playersRef = useRef<MultiSelect>(null);
  const [name, setName] = useState('');
  const [playerIds, setPlayerIds] = useState<number[]>([]);
  const [pointsPerMatch, setPointsPerMatch] = useState(24);
  const [venue, setVenue] = useState<TVenue>(DEFAULT_VENUE);
  // Courts and rounds follow the number of players until the user sets them.
  const [chosenCourts, setChosenCourts] = useState<number | null>(null);
  const [chosenRounds, setChosenRounds] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useRetryFocus(formRef, !!error);

  const courtLimit = Math.max(maxCourts(playerIds.length), 1);
  const courts = Math.min(chosenCourts ?? courtLimit, courtLimit);
  const hasEnoughPlayers = playerIds.length >= PLAYERS_PER_COURT;
  const rounds =
    chosenRounds ??
    (hasEnoughPlayers ? defaultRoundCount(playerIds.length, courts) : 3);
  const resting = Math.max(playerIds.length - courts * PLAYERS_PER_COURT, 0);
  const canSave = !!name.trim() && hasEnoughPlayers && !saving;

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
        { name, playerIds, courts, venue, rounds, pointsPerMatch },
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
          Een Americano: elke ronde speel je met een andere partner en de punten
          die je scoort, tellen voor jezelf.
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
          <div className={cx(styles.group, styles.full)}>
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
              {describePlayers(playerIds.length, courts, resting, venue)}
            </small>
          </div>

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
            <label htmlFor="points">Punten per wedstrijd</label>
            <Dropdown
              inputId="points"
              value={pointsPerMatch}
              onChange={(event) => setPointsPerMatch(event.value)}
              options={POINTS_OPTIONS}
              checkmark
            />
          </div>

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
