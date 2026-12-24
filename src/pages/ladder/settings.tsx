import classNames from 'classnames/bind';
import type {
  GetServerSidePropsResult,
  InferGetServerSidePropsType,
} from 'next';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { Button } from 'primereact/button';
import { InputNumber } from 'primereact/inputnumber';
import { FormEvent, useRef, useState } from 'react';
import { ErrorMessage } from '@blaco/components/ErrorMessage';
import { PageHeader } from '@blaco/components/PageHeader';
import {
  MAX_WINNING_SCORE,
  MIN_WINNING_SCORE,
  isWinningScore,
} from '@blaco/domain/ladder';
import {
  ILadderSettings,
  getLadderSettings,
} from '@blaco/services/LadderService';
import { sendJson } from '@blaco/utils/sendJson';
import { useRetryFocus } from '@blaco/utils/useRetryFocus';
import styles from './LadderSettings.module.css';

const cx = classNames.bind(styles);

export default function LadderSettingsPage({
  settings,
}: InferGetServerSidePropsType<typeof getServerSideProps>) {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [winningScore, setWinningScore] = useState<number | null>(
    settings.winningScore,
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useRetryFocus(formRef, !!error);

  const canSave = isWinningScore(winningScore) && !saving;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSave) return;

    setSaving(true);
    setError(null);

    try {
      await sendJson('/api/ladder', 'PUT', { winningScore });
      await router.push('/ladder');
    } catch (caught) {
      setError((caught as Error).message);
      setSaving(false);
    }
  }

  return (
    <>
      <Head>
        <title>Instellingen ladder | Blaco</title>
      </Head>
      <PageHeader
        title="Instellingen"
        links={[{ href: '/ladder/rules', label: 'Spelregels' }]}
      >
        <p>Stel de ladder in op wat jullie spelen.</p>
      </PageHeader>

      <form ref={formRef} className={cx(styles.form)} onSubmit={handleSubmit}>
        <div className={cx(styles.group)}>
          <label htmlFor="winning-score">Punten om te winnen</label>
          <InputNumber
            inputId="winning-score"
            value={winningScore}
            onValueChange={(event) => setWinningScore(event.value ?? null)}
            min={MIN_WINNING_SCORE}
            max={MAX_WINNING_SCORE}
            showButtons
            buttonLayout="horizontal"
            incrementButtonIcon="pi pi-plus"
            decrementButtonIcon="pi pi-minus"
            aria-describedby="winning-score-help"
          />
          <small id="winning-score-help" className={cx(styles.help)}>
            Wie als eerste dit aantal punten heeft, wint de wedstrijd. Gespeelde
            wedstrijden houden hun uitslag.
          </small>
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
            onClick={() => router.push('/ladder')}
          />
          <Button
            type="submit"
            label="Opslaan"
            disabled={!canSave}
            loading={saving}
          />
        </div>
      </form>
    </>
  );
}

export async function getServerSideProps(): Promise<
  GetServerSidePropsResult<{ settings: ILadderSettings }>
> {
  return { props: { settings: await getLadderSettings() } };
}
