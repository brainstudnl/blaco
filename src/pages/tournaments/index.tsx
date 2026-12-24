import classNames from 'classnames/bind';
import { GetServerSidePropsResult, InferGetServerSidePropsType } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import { Card, CardList } from '@blaco/components/CardList';
import { PageHeader } from '@blaco/components/PageHeader';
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
        <title>Toernooien | Blaco</title>
      </Head>
      <PageHeader
        title="Toernooien"
        links={[{ href: '/rules', label: 'Spelregels' }]}
      />

      {tournaments.length ? (
        <CardList>
          {tournaments.map((tournament) => (
            <Card key={tournament.id} href={`/tournaments/${tournament.id}`}>
              <span className={cx(styles.text)}>
                <span className={cx(styles.name)}>{tournament.name}</span>
                <span className={cx(styles.meta)}>
                  {formatDate(tournament.createdAt)} · {tournament.playerCount}{' '}
                  spelers · {tournament.matchesPlayed} van{' '}
                  {tournament.matchesTotal} wedstrijden gespeeld
                </span>
              </span>
              <StatusTag status={tournament.status} />
            </Card>
          ))}
        </CardList>
      ) : (
        <p>
          Er is nog geen toernooi.{' '}
          <Link href="/tournaments/create" className="link">
            Start het eerste toernooi
          </Link>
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
