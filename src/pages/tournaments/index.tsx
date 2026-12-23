import classNames from 'classnames/bind';
import { GetServerSidePropsResult, InferGetServerSidePropsType } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import { StatusTag } from '@blaco/components/StatusTag';
import {
  ITournamentSummary,
  listTournaments,
} from '@blaco/services/TournamentService';
import { formatDate } from '@blaco/utils/formatDate';
import styles from './Tournaments.module.css';

const cx = classNames.bind(styles);

export default function TournamentsPage({
  tournaments,
}: InferGetServerSidePropsType<typeof getServerSideProps>) {
  return (
    <>
      <Head>
        <title>Toernooien | Brainstud Padel</title>
      </Head>
      <h1>Toernooien</h1>

      {tournaments.length ? (
        <ul className={cx(styles.list)}>
          {tournaments.map((tournament) => (
            <li key={tournament.id}>
              <Link
                href={`/tournaments/${tournament.id}`}
                className={cx(styles.item)}
              >
                <span className={cx(styles.text)}>
                  <span className={cx(styles.name)}>{tournament.name}</span>
                  <span className={cx(styles.meta)}>
                    {formatDate(tournament.createdAt)} ·{' '}
                    {tournament.playerCount} spelers ·{' '}
                    {tournament.matchesPlayed} van {tournament.matchesTotal}{' '}
                    wedstrijden gespeeld
                  </span>
                </span>
                <StatusTag status={tournament.status} />
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p>
          Er is nog geen toernooi.{' '}
          <Link href="/tournaments/create">Start het eerste toernooi</Link>
        </p>
      )}
    </>
  );
}

export async function getServerSideProps(): Promise<
  GetServerSidePropsResult<{ tournaments: ITournamentSummary[] }>
> {
  return { props: { tournaments: await listTournaments() } };
}
