import classNames from 'classnames/bind';
import { GetServerSidePropsResult, InferGetServerSidePropsType } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import { Level } from '@blaco/components/Level';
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
        <title>Ladder | Brainstud</title>
      </Head>
      <header className={cx(styles.header)}>
        <h1>Ladder</h1>
        <p className="intro">
          De laddercompetitie tafelvoetbal.{' '}
          <Link href="/ladder/matches">Gespeelde wedstrijden</Link>
        </p>
      </header>

      <div className={cx(styles.levels)}>
        {levels.map((level) => (
          <Level key={level} level={level} players={playersPerLevel[level]} />
        ))}
      </div>
    </>
  );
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
