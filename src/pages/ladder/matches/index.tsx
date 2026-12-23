import classNames from 'classnames/bind';
import { GetServerSidePropsResult, InferGetServerSidePropsType } from 'next';
import Head from 'next/head';
import { Card, CardList } from '@blaco/components/CardList';
import { DotRow } from '@blaco/components/DotRow';
import { EmptyState } from '@blaco/components/EmptyState';
import { PageHeader } from '@blaco/components/PageHeader';
import { PlayerChip } from '@blaco/components/PlayerChip';
import { ILadderMatch, listLadderMatches } from '@blaco/services/LadderService';
import { formatDate, formatTime } from '@blaco/utils/formatDate';
import styles from './MatchPage.module.css';

const cx = classNames.bind(styles);

export default function MatchesPage({
  matches,
}: InferGetServerSidePropsType<typeof getServerSideProps>) {
  return (
    <>
      <Head>
        <title>Gespeelde wedstrijden | Blaco</title>
      </Head>
      <PageHeader
        title="Gespeelde wedstrijden"
        links={[{ href: '/ladder/rules', label: 'Spelregels' }]}
      />

      {matches.length ? (
        <CardList>
          {matches.map((match) => (
            <Card key={match.id}>
              <MatchResult match={match} />
            </Card>
          ))}
        </CardList>
      ) : (
        <EmptyState
          link={{
            href: '/ladder/matches/create',
            label: 'Wedstrijd registreren',
          }}
        >
          Het wachten is op de eerste wedstrijd.
        </EmptyState>
      )}
    </>
  );
}

function MatchResult({ match }: { match: ILadderMatch }) {
  const { challenger, defender, scoreChallenger, scoreDefender } = match;
  const sides = [
    {
      role: 'Uitdager',
      name: challenger.name,
      score: scoreChallenger,
      won: scoreChallenger > scoreDefender,
    },
    {
      role: 'Uitgedaagde',
      name: defender.name,
      score: scoreDefender,
      won: scoreDefender > scoreChallenger,
    },
  ];

  return (
    <div className={cx(styles.base)}>
      <DotRow
        className={cx(styles.date)}
        items={[formatDate(match.playedAt), formatTime(match.playedAt)]}
      />
      {sides.map(({ role, name, score, won }) => (
        <div key={role} className={cx(styles.side, { won })}>
          <span className={cx(styles.player)}>
            <span className="p-hidden-accessible">{role}: </span>
            <PlayerChip name={name} winner={won} />
          </span>
          <span className={cx(styles.score)}>{score}</span>
        </div>
      ))}
    </div>
  );
}

export async function getServerSideProps(): Promise<
  GetServerSidePropsResult<{ matches: ILadderMatch[] }>
> {
  return { props: { matches: await listLadderMatches() } };
}
