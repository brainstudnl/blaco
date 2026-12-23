import classNames from 'classnames/bind';
import type {
  GetServerSidePropsContext,
  GetServerSidePropsResult,
  InferGetServerSidePropsType,
} from 'next';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { MatchCard } from '@blaco/components/MatchCard';
import { StandingsTable } from '@blaco/components/StandingsTable';
import { StatusTag } from '@blaco/components/StatusTag';
import {
  ITournamentDetail,
  getTournamentDetail,
} from '@blaco/services/TournamentService';
import { NotFoundError } from '@blaco/services/errors';
import { formatDate } from '@blaco/utils/formatDate';
import styles from './TournamentDetail.module.css';

const cx = classNames.bind(styles);

export default function TournamentPage({
  tournament,
}: InferGetServerSidePropsType<typeof getServerSideProps>) {
  const router = useRouter();

  /** Loads the page data again, so the standings follow the new score. */
  function refresh() {
    router.replace(router.asPath, undefined, { scroll: false });
  }

  return (
    <>
      <Head>
        <title>{`${tournament.name} | Brainstud Padel`}</title>
      </Head>

      <header className={cx(styles.header)}>
        <div>
          <h1>{tournament.name}</h1>
          <p className={cx(styles.meta)}>
            {formatDate(tournament.createdAt)} · {tournament.playerCount}{' '}
            spelers · wedstrijden tot {tournament.pointsPerMatch} punten ·{' '}
            {tournament.matchesPlayed} van {tournament.matchesTotal} gespeeld
          </p>
        </div>
        <StatusTag status={tournament.status} />
      </header>

      <section aria-labelledby="standings">
        <h2 id="standings">Stand</h2>
        <StandingsTable standings={tournament.standings} />
      </section>

      <section aria-labelledby="rounds">
        <h2 id="rounds">Rondes</h2>
        {tournament.rounds.map((round) => (
          <div key={round.number} className={cx(styles.round)}>
            <h3>Ronde {round.number}</h3>
            <div className={cx(styles.matches)}>
              {round.matches.map((match) => (
                <MatchCard
                  key={match.id}
                  match={match}
                  pointsPerMatch={tournament.pointsPerMatch}
                  onSaved={refresh}
                />
              ))}
            </div>
            {round.resting.length ? (
              <p className={cx(styles.resting)}>
                Rust: {round.resting.map(({ name }) => name).join(', ')}
              </p>
            ) : null}
          </div>
        ))}
      </section>
    </>
  );
}

export async function getServerSideProps({
  params,
}: GetServerSidePropsContext): Promise<
  GetServerSidePropsResult<{ tournament: ITournamentDetail }>
> {
  try {
    const tournament = await getTournamentDetail(Number(params?.id));
    return { props: { tournament } };
  } catch (error) {
    if (error instanceof NotFoundError) return { notFound: true };
    throw error;
  }
}
