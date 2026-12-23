import classNames from 'classnames/bind';
import { GetServerSidePropsResult, InferGetServerSidePropsType } from 'next';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { Button } from 'primereact/button';
import { InputText } from 'primereact/inputtext';
import { FormEvent, useRef, useState } from 'react';
import { Card, CardList } from '@blaco/components/CardList';
import { EmptyState } from '@blaco/components/EmptyState';
import { ErrorMessage } from '@blaco/components/ErrorMessage';
import { PageHeader } from '@blaco/components/PageHeader';
import { PlayerChip } from '@blaco/components/PlayerChip';
import { IPlayer, listPlayers } from '@blaco/services/PlayerService';
import { sendJson } from '@blaco/utils/sendJson';
import { useRetryFocus } from '@blaco/utils/useRetryFocus';
import styles from './Players.module.css';

const cx = classNames.bind(styles);

export default function PlayersPage({
  players,
}: InferGetServerSidePropsType<typeof getServerSideProps>) {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const [name, setName] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useRetryFocus(formRef, !!error);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError(null);

    try {
      await sendJson('/api/players', 'POST', { name });
      setName('');
      // The button is off now, and the next name goes here.
      nameRef.current?.focus({ preventScroll: true });
      await router.replace(router.asPath, undefined, { scroll: false });
    } catch (caught) {
      setError((caught as Error).message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <Head>
        <title>Spelers | Blaco</title>
      </Head>
      <PageHeader title="Spelers" />

      <form ref={formRef} className={cx(styles.form)} onSubmit={handleSubmit}>
        <label htmlFor="player-name">Nieuwe speler</label>
        <div className={cx(styles.row)}>
          <InputText
            ref={nameRef}
            id="player-name"
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              setError(null);
            }}
            placeholder="Naam"
            maxLength={255}
            autoComplete="off"
            invalid={!!error}
            aria-invalid={!!error}
            aria-describedby={error ? 'player-name-error' : undefined}
          />
          <Button
            type="submit"
            label="Toevoegen"
            disabled={!name.trim()}
            loading={saving}
          />
        </div>
        {error ? (
          <ErrorMessage id="player-name-error">{error}</ErrorMessage>
        ) : null}
      </form>

      {players.length ? (
        <CardList columns>
          {players.map((player) => (
            <Card key={player.id}>
              <PlayerChip name={player.name} />
            </Card>
          ))}
        </CardList>
      ) : (
        <EmptyState>
          Nog niemand op de lijst. Voeg jezelf als eerste toe.
        </EmptyState>
      )}
    </>
  );
}

export async function getServerSideProps(): Promise<
  GetServerSidePropsResult<{ players: IPlayer[] }>
> {
  return { props: { players: await listPlayers() } };
}
