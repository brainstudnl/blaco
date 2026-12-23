import classNames from 'classnames/bind';
import type {
  GetServerSidePropsResult,
  InferGetServerSidePropsType,
} from 'next';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Button } from 'primereact/button';
import { Dropdown } from 'primereact/dropdown';
import { InputNumber } from 'primereact/inputnumber';
import { InputText } from 'primereact/inputtext';
import { MultiSelect } from 'primereact/multiselect';
import { FormEvent, useState } from 'react';
import {
  MAX_PLAYERS,
  MAX_ROUNDS,
  PLAYERS_PER_COURT,
  defaultRoundCount,
  maxCourts,
} from '@blaco/domain/americano';
import { IPlayer, listPlayers } from '@blaco/services/PlayerService';
import { sendJson } from '@blaco/utils/sendJson';
import styles from './TournamentCreate.module.css';

const cx = classNames.bind(styles);

const POINTS_OPTIONS = [16, 21, 24, 32].map((points) => ({
  label: `${points} punten`,
  value: points,
}));

export default function CreateTournament({
  players,
}: InferGetServerSidePropsType<typeof getServerSideProps>) {
  const router = useRouter();
  const [name, setName] = useState('');
  const [playerIds, setPlayerIds] = useState<number[]>([]);
  const [pointsPerMatch, setPointsPerMatch] = useState(24);
  // Courts and rounds follow the number of players until the user sets them.
  const [chosenCourts, setChosenCourts] = useState<number | null>(null);
  const [chosenRounds, setChosenRounds] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const courtLimit = Math.max(maxCourts(playerIds.length), 1);
  const courts = Math.min(chosenCourts ?? courtLimit, courtLimit);
  const hasEnoughPlayers = playerIds.length >= PLAYERS_PER_COURT;
  const rounds =
    chosenRounds ??
    (hasEnoughPlayers ? defaultRoundCount(playerIds.length, courts) : 3);
  const resting = Math.max(playerIds.length - courts * PLAYERS_PER_COURT, 0);
  const canSave = !!name.trim() && hasEnoughPlayers && !saving;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSave) return;

    setSaving(true);
    setError(null);

    try {
      const { id } = await sendJson<{ id: number }>(
        '/api/tournaments',
        'POST',
        { name, playerIds, courts, rounds, pointsPerMatch },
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
        <title>Nieuw toernooi | Brainstud Padel</title>
      </Head>
      <h1>Nieuw toernooi</h1>
      <p className="intro">
        Een Americano: elke ronde speel je met een andere partner en de punten
        die je scoort tellen voor jezelf.
      </p>

      {players.length < PLAYERS_PER_COURT ? (
        <p>
          Een toernooi heeft minimaal {PLAYERS_PER_COURT} spelers nodig.{' '}
          <Link href="/players">Voeg eerst spelers toe</Link>
        </p>
      ) : (
        <form className={cx(styles.form)} onSubmit={handleSubmit}>
          <div className={cx(styles.group, styles.full)}>
            <label htmlFor="name">Naam</label>
            <InputText
              id="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Vrijdagmiddagpadel"
              maxLength={255}
              autoComplete="off"
              required
            />
          </div>

          <div className={cx(styles.group, styles.full)}>
            <label htmlFor="players">Spelers</label>
            <MultiSelect
              inputId="players"
              value={playerIds}
              onChange={(event) => setPlayerIds(event.value)}
              options={players}
              optionLabel="name"
              optionValue="id"
              display="chip"
              filter={players.length > 8}
              selectionLimit={MAX_PLAYERS}
              placeholder="Kies minimaal 4 spelers"
              aria-describedby="players-help"
            />
            <small id="players-help" className={cx(styles.help)}>
              {describePlayers(playerIds.length, courts, resting)}
            </small>
          </div>

          <div className={cx(styles.group)}>
            <label htmlFor="courts">Banen</label>
            <InputNumber
              inputId="courts"
              value={courts}
              onValueChange={(event) => setChosenCourts(event.value ?? null)}
              min={1}
              max={courtLimit}
              showButtons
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
            />
          </div>

          <div className={cx(styles.group)}>
            <label htmlFor="points">Punten per wedstrijd</label>
            <Dropdown
              inputId="points"
              value={pointsPerMatch}
              onChange={(event) => setPointsPerMatch(event.value)}
              options={POINTS_OPTIONS}
            />
          </div>

          {error ? (
            <p role="alert" className={cx(styles.error, styles.full)}>
              {error}
            </p>
          ) : null}

          <div className={cx(styles.buttons, styles.full)}>
            <Button
              type="button"
              label="Annuleren"
              link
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

function describePlayers(count: number, courts: number, resting: number) {
  if (count < PLAYERS_PER_COURT) {
    return `${count} van minimaal ${PLAYERS_PER_COURT} spelers gekozen.`;
  }

  const onCourts = `${count} spelers op ${courts} ${courts === 1 ? 'baan' : 'banen'}`;
  if (resting === 0) return `${onCourts}: iedereen speelt elke ronde.`;

  return `${onCourts}: elke ronde ${resting === 1 ? 'rust 1 speler' : `rusten ${resting} spelers`}.`;
}

export async function getServerSideProps(): Promise<
  GetServerSidePropsResult<{ players: IPlayer[] }>
> {
  return { props: { players: await listPlayers() } };
}
