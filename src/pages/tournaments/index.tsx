import classNames from 'classnames/bind';
import { GetServerSidePropsResult, InferGetServerSidePropsType } from 'next';
import Head from 'next/head';
import { Card, CardList } from '@blaco/components/CardList';
import { DotRow } from '@blaco/components/DotRow';
import { EmptyState } from '@blaco/components/EmptyState';
import { PageHeader } from '@blaco/components/PageHeader';
import { StatusTag } from '@blaco/components/StatusTag';
import {
  ITournamentSummary,
  listTournaments,
} from '@blaco/services/TournamentService';
import { formatCount } from '@blaco/utils/formatCount';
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
              <span className={cx(styles.base)}>
                <span className={cx(styles.name)}>{tournament.name}</span>
                <span className={cx(styles.status)}>
                  <StatusTag status={tournament.status} />
                  {formatDate(tournament.createdAt)}
                </span>
                <DotRow
                  items={[
                    formatCount(tournament.playerCount, 'speler', 'spelers'),
                    `${tournament.matchesPlayed} van ${formatCount(tournament.matchesTotal, 'wedstrijd', 'wedstrijden')} gespeeld`,
                  ]}
                  className={cx(styles.meta)}
                />
              </span>
            </Card>
          ))}
        </CardList>
      ) : (
        <EmptyState
          link={{
            href: '/tournaments/create',
            label: 'Start het eerste toernooi',
          }}
        >
          Het speelschema is nog leeg.
        </EmptyState>
      )}
    </>
  );
}

export async function getServerSideProps(): Promise<
  GetServerSidePropsResult<{ tournaments: ITournamentSummary[] }>
> {
  return { props: { tournaments: await listTournaments() } };
}
