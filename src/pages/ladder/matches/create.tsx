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
import {
  FormEvent,
  KeyboardEvent,
  RefObject,
  useEffect,
  useRef,
  useState,
} from 'react';
import { EmptyState } from '@blaco/components/EmptyState';
import { ErrorMessage } from '@blaco/components/ErrorMessage';
import { PageHeader } from '@blaco/components/PageHeader';
import { WINNING_SCORE, getDefenders } from '@blaco/domain/ladder';
import {
  ILadderPlayer,
  listLadderPlayers,
} from '@blaco/services/LadderService';
import { parseDateTime } from '@blaco/utils/parseDateTime';
import { sendJson } from '@blaco/utils/sendJson';
import styles from './MatchCreate.module.css';

const cx = classNames.bind(styles);

type TField =
  | 'challenger'
  | 'defender'
  | 'challengerScore'
  | 'defenderScore'
  | 'playedAt';

interface IError {
  message: string;
  /** The fields to change, first one first. A failed save has none. */
  fields?: TField[];
}

export default function CreateMatch({
  users,
}: InferGetServerSidePropsType<typeof getServerSideProps>) {
  const [challengerId, setChallengerId] = useState<number | null>(null);
  const [defenderId, setDefenderId] = useState<number | null>(null);
  const [challengerScore, setChallengerScore] = useState<number | null>(null);
  const [defenderScore, setDefenderScore] = useState<number | null>(null);
  // Text that is no usable date stays as typed, so it is a string.
  const [playedAt, setPlayedAt] = useState<Date | string | null>(
    () => new Date(),
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<IError | null>(null);
  const router = useRouter();

  const formRef = useRef<HTMLFormElement>(null);
  const challengerRef = useRef<Dropdown>(null);
  const defenderRef = useRef<Dropdown>(null);
  const challengerScoreRef = useRef<InputNumber>(null);
  const defenderScoreRef = useRef<InputNumber>(null);
  const playedAtRef = useRef<Calendar>(null);

  const defenders = getDefenders(challengerId, users);

  // The button is disabled while saving and loses focus, so a failed save gives
  // it back: the next Enter tries again.
  useEffect(() => {
    if (!error || error.fields || document.activeElement !== document.body) {
      return;
    }

    formRef.current
      ?.querySelector<HTMLButtonElement>('button[type="submit"]')
      ?.focus({ preventScroll: true });
  }, [error]);

  function findProblem(): IError | null {
    if (challengerId === null) {
      return { fields: ['challenger'], message: 'Kies een uitdager.' };
    }
    if (defenderId === null) {
      return { fields: ['defender'], message: 'Kies een uitgedaagde.' };
    }
    if (challengerScore === null || defenderScore === null) {
      const fields: TField[] = [];
      if (challengerScore === null) fields.push('challengerScore');
      if (defenderScore === null) fields.push('defenderScore');
      return {
        fields,
        message: 'Vul bij beide spelers de punten in.',
      };
    }
    if (!(playedAt instanceof Date) || playedAt > new Date()) {
      return {
        fields: ['playedAt'],
        message:
          'Vul een datum en tijd in die niet in de toekomst ligt, bijvoorbeeld 23-12-2026 16:30.',
      };
    }
    return null;
  }

  function focusField(field: TField) {
    const refs = {
      challenger: challengerRef,
      defender: defenderRef,
      challengerScore: challengerScoreRef,
      defenderScore: defenderScoreRef,
      playedAt: playedAtRef,
    };
    refs[field].current?.focus();
    // Focus opens the calendar, which would cover the message.
    if (field === 'playedAt') playedAtRef.current?.hide();
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving) return;

    const problem = findProblem();
    setError(problem);
    if (problem?.fields) return focusField(problem.fields[0]);

    setSaving(true);
    try {
      await sendJson('/api/ladder/matches', 'POST', {
        played_at: (playedAt as Date).toISOString(),
        score_challenger: challengerScore,
        score_defender: defenderScore,
        challenger_id: challengerId,
        defender_id: defenderId,
      });
      await router.push('/ladder');
    } catch (caught) {
      setError({ message: (caught as Error).message });
      setSaving(false);
    }
  }

  /** A change makes the message out of date. */
  function change<T>(set: (_value: T) => void) {
    return (value: T) => {
      set(value);
      setError(null);
    };
  }

  function chooseChallenger(id: number) {
    setChallengerId(id);
    const isAllowed = getDefenders(id, users).some((d) => d.id === defenderId);
    if (!isAllowed) setDefenderId(null);
  }

  const invalid = (field: TField) => !!error?.fields?.includes(field);
  const describedBy = (field: TField) =>
    invalid(field) ? 'match-error' : undefined;
  const inputProps = (field: TField) => ({
    'aria-invalid': invalid(field),
    'aria-describedby': describedBy(field),
  });

  return (
    <>
      <Head>
        <title>Wedstrijd registreren | Blaco</title>
      </Head>
      <PageHeader
        title="Wedstrijd registreren"
        links={[{ href: '/ladder/rules', label: 'Spelregels' }]}
      />

      {users.length < 2 ? (
        <div className={cx(styles.empty)}>
          <EmptyState
            link={{ href: '/players', label: 'Voeg eerst spelers toe' }}
          >
            Voor een wedstrijd heb je twee spelers nodig.
          </EmptyState>
        </div>
      ) : null}

      <form
        ref={formRef}
        className={cx(styles.form)}
        onSubmit={handleSubmit}
        noValidate
      >
        <fieldset className={cx(styles.group)}>
          <legend className="p-hidden-accessible">Uitdager</legend>
          <label htmlFor="challenger">Uitdager</label>
          <PlayerDropdown
            dropdownRef={challengerRef}
            inputId="challenger"
            players={users}
            value={challengerId}
            onChange={change(chooseChallenger)}
            invalid={invalid('challenger')}
            inputProps={inputProps('challenger')}
          />
          <label htmlFor="challenger-score">Punten</label>
          <InputNumber
            ref={challengerScoreRef}
            inputId="challenger-score"
            value={challengerScore}
            onChange={(event) => change(setChallengerScore)(event.value)}
            onValueChange={(event) => setChallengerScore(event.value ?? null)}
            min={0}
            max={WINNING_SCORE}
            invalid={invalid('challengerScore')}
            pt={{ input: { root: inputProps('challengerScore') } }}
          />
        </fieldset>

        <fieldset className={cx(styles.group)}>
          <legend className="p-hidden-accessible">Uitgedaagde</legend>
          <label htmlFor="defender">Uitgedaagde</label>
          <PlayerDropdown
            dropdownRef={defenderRef}
            inputId="defender"
            players={defenders}
            value={defenderId}
            onChange={change(setDefenderId)}
            disabled={challengerId === null}
            emptyMessage={describeNoDefenders(users.length)}
            invalid={invalid('defender')}
            inputProps={{
              ...inputProps('defender'),
              'aria-describedby':
                challengerId === null
                  ? 'defender-hint'
                  : describedBy('defender'),
            }}
          />
          {challengerId === null ? (
            <small id="defender-hint" className={cx(styles.hint)}>
              Kies eerst een uitdager.
            </small>
          ) : null}
          <label htmlFor="defender-score">Punten</label>
          <InputNumber
            ref={defenderScoreRef}
            inputId="defender-score"
            value={defenderScore}
            onChange={(event) => change(setDefenderScore)(event.value)}
            onValueChange={(event) => setDefenderScore(event.value ?? null)}
            min={0}
            max={WINNING_SCORE}
            invalid={invalid('defenderScore')}
            pt={{ input: { root: inputProps('defenderScore') } }}
          />
        </fieldset>

        <div className={cx(styles.field)}>
          <label htmlFor="played-at">Gespeeld op</label>
          <Calendar
            ref={playedAtRef}
            inputId="played-at"
            showTime
            hourFormat="24"
            dateFormat="dd-mm-yy"
            maxDate={new Date()}
            // PrimeReact accepts text here with keepInvalid; its type does not.
            value={playedAt as Date | null}
            onChange={(event) => change(setPlayedAt)(event.value ?? null)}
            keepInvalid
            parseDateTime={readPlayedAt}
            invalid={invalid('playedAt')}
            pt={{ input: { root: inputProps('playedAt') } }}
          />
        </div>

        {error ? (
          <ErrorMessage id="match-error" className={cx(styles.full)}>
            {error.message}
          </ErrorMessage>
        ) : null}

        <div className={cx(styles.buttons)}>
          <Button
            type="button"
            label="Annuleren"
            link
            disabled={saving}
            onClick={() => router.push('/ladder')}
          />
          <Button type="submit" label="Opslaan" loading={saving} />
        </div>
      </form>
    </>
  );
}

interface IDropdownProps {
  dropdownRef: RefObject<Dropdown>;
  inputId: string;
  players: ILadderPlayer[];
  value: number | null;
  onChange: (_id: number) => void;
  disabled?: boolean;
  emptyMessage?: string;
  invalid: boolean;
  inputProps: object;
}

function PlayerDropdown({
  dropdownRef,
  players,
  inputProps,
  onChange,
  ...props
}: IDropdownProps) {
  /**
   * In the search field PrimeReact picks the highlighted player on Escape.
   * Escape only closes the list.
   */
  function closeOnEscape(event: KeyboardEvent) {
    if (event.key !== 'Escape') return;

    event.preventDefault();
    event.stopPropagation();
    dropdownRef.current?.hide();
    dropdownRef.current?.focus();
  }

  return (
    <Dropdown
      {...props}
      ref={dropdownRef}
      // Not "optionValue": with it, PrimeReact 10.6 loses a keyboard choice.
      options={players.map(({ id, name }) => ({ label: name, value: id }))}
      onChange={(event) => onChange(event.value)}
      placeholder="Kies een speler"
      filter={players.length > 5}
      resetFilterOnHide
      filterPlaceholder="Zoek op naam"
      pt={{
        input: inputProps,
        panel: { onKeyDownCapture: closeOnEscape },
        filterInput: { 'aria-label': 'Zoek op naam' },
      }}
    />
  );
}

function describeNoDefenders(playerCount: number) {
  return playerCount < 2
    ? 'Voeg eerst nog een speler toe bij Spelers.'
    : 'Er staat niemand boven de uitdager. Kies een andere uitdager.';
}

/** Throwing makes the calendar keep the text as it was typed. */
function readPlayedAt(text: string): Date {
  const date = parseDateTime(text);
  if (!date || date > new Date()) throw new Error('No date in the past');

  return date;
}

export async function getServerSideProps(): Promise<
  GetServerSidePropsResult<{ users: ILadderPlayer[] }>
> {
  return { props: { users: await listLadderPlayers() } };
}
