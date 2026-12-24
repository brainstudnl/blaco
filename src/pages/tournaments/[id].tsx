import classNames from 'classnames/bind';
import type {
  GetServerSidePropsContext,
  GetServerSidePropsResult,
  InferGetServerSidePropsType,
} from 'next';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { DotRow } from '@blaco/components/DotRow';
import { PageHeader } from '@blaco/components/PageHeader';
import { Round } from '@blaco/components/Round';
import { StandingsTable } from '@blaco/components/StandingsTable';
import { StatusTag } from '@blaco/components/StatusTag';
import type { IScoring } from '@blaco/domain/scoring';
import {
  ITournamentDetail,
  getTournamentDetail,
} from '@blaco/services/TournamentService';
import { NotFoundError } from '@blaco/services/errors';
import { formatCount } from '@blaco/utils/formatCount';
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

  const currentRound =
    tournament.status === 'active'
      ? tournament.rounds.find((round) =>
          round.matches.some((match) => match.scoreA === null),
        )
      : undefined;

  const scoring: IScoring = {
    scoring: tournament.scoring,
    points: tournament.pointsPerMatch,
  };

  const standings = (headingId: string, className: string) => (
    <section className={className} aria-labelledby={headingId}>
      <h2 id={headingId}>Stand</h2>
      <StandingsTable
        standings={tournament.standings}
        teams={tournament.format === 'FIXED_TEAMS'}
      />
    </section>
  );

  return (
    <>
      <Head>
        <title>{`${tournament.name} | Blaco`}</title>
      </Head>

      <PageHeader
        title={tournament.name}
        links={[{ href: '/rules', label: 'Spelregels' }]}
      >
        <p className={cx(styles.meta)}>
          <StatusTag status={tournament.status} onPage />
          <DotRow
            items={[
              formatDate(tournament.createdAt),
              formatCount(tournament.playerCount, 'speler', 'spelers'),
              tournament.format === 'FIXED_TEAMS'
                ? 'vaste teams'
                : 'wisselende partners',
              describeMatch(scoring),
              `${tournament.matchesPlayed} van ${formatCount(tournament.matchesTotal, 'wedstrijd', 'wedstrijden')} gespeeld`,
            ]}
          />
        </p>
      </PageHeader>

      {/* Twice, so reading order follows the screen: see the module CSS. */}
      {standings('standings-wide', styles.wideOnly)}

      <section aria-labelledby="rounds">
        <h2 id="rounds">Rondes</h2>
        {tournament.rounds.map((round) => (
          <Round
            key={round.number}
            round={round}
            isCurrent={round === currentRound}
            scoring={scoring}
            venue={tournament.venue}
            onSaved={refresh}
          />
        ))}
      </section>

      {standings('standings-phone', styles.phoneOnly)}
    </>
  );
}

/** The way of scoring in the line under the name of the tournament. */
function describeMatch({ scoring, points }: IScoring) {
  if (scoring === 'TOTAL') return `${points} punten per wedstrijd`;
  if (scoring === 'FIRST_TO')
    return `eerste tot ${formatCount(points, 'punt', 'punten')}`;

  return 'vrije uitslag';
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
