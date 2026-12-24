import classNames from 'classnames/bind';
import { GetServerSidePropsResult, InferGetServerSidePropsType } from 'next';
import Head from 'next/head';
import { EmptyState } from '@blaco/components/EmptyState';
import { Level } from '@blaco/components/Level';
import { PageHeader } from '@blaco/components/PageHeader';
import { BOTTOM_LEVEL } from '@blaco/domain/ladder';
import {
  ILadderPlayer,
  listLadderPlayers,
} from '@blaco/services/LadderService';
import styles from './Ladder.module.css';

const cx = classNames.bind(styles);

const levels = Array.from({ length: BOTTOM_LEVEL }, (_, i) => i + 1);

export default function LadderPage({
  playersPerLevel,
}: InferGetServerSidePropsType<typeof getServerSideProps>) {
  return (
    <>
      <Head>
        <title>Ladder | Blaco</title>
      </Head>
      <PageHeader
        title="Ladder"
        links={[
          { href: '/ladder/matches', label: 'Gespeelde wedstrijden' },
          { href: '/ladder/rules', label: 'Spelregels' },
          { href: '/ladder/settings', label: 'Instellingen' },
        ]}
      >
        <p>{describeLadder(playersPerLevel)}</p>
      </PageHeader>

      {Object.keys(playersPerLevel).length ? (
        <div className={cx(styles.levels)}>
          {levels.map((level) => (
            <Level key={level} level={level} players={playersPerLevel[level]} />
          ))}
        </div>
      ) : (
        <EmptyState link={{ href: '/players', label: 'Voeg spelers toe' }}>
          Er staat nog niemand op de ladder.
        </EmptyState>
      )}
    </>
  );
}

function describeLadder(playersPerLevel: Record<number, ILadderPlayer[]>) {
  const question = 'Wie is de beste van kantoor?';
  const used = Object.keys(playersPerLevel).map(Number);

  if (used.length === 0) return question;
  if (used.length === 1 && used[0] === BOTTOM_LEVEL) {
    return `${question} Iedereen staat nog onderaan, dus daag uit wie je wilt.`;
  }

  return `${question} Daag iemand van de trede boven je uit. Als je wint, is die plek van jou.`;
}

export async function getServerSideProps(): Promise<
  GetServerSidePropsResult<{ playersPerLevel: Record<number, ILadderPlayer[]> }>
> {
  const playersPerLevel: Record<number, ILadderPlayer[]> = {};

  for (const player of await listLadderPlayers()) {
    (playersPerLevel[player.level] ??= []).push(player);
  }

  return { props: { playersPerLevel } };
}
