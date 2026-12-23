import classNames from 'classnames/bind';
import { GetServerSidePropsResult, InferGetServerSidePropsType } from 'next';
import Head from 'next/head';
import { Column } from 'primereact/column';
import { DataTable } from 'primereact/datatable';
import { Fragment } from 'react';
import { PageHeader } from '@blaco/components/PageHeader';
import { UserAvatar } from '@blaco/components/UserAvatar';
import { ILadderMatch, listLadderMatches } from '@blaco/services/LadderService';
import styles from './MatchPage.module.css';

const cx = classNames.bind(styles);

export default function MatchesPage({
  matches,
}: InferGetServerSidePropsType<typeof getServerSideProps>) {
  return (
    <>
      <Head>
        <title>Gespeelde wedstrijden | Brainstud Padel</title>
      </Head>
      <PageHeader
        title="Gespeelde wedstrijden"
        links={[{ href: '/ladder/rules', label: 'Spelregels' }]}
      />
      <DataTable
        value={matches}
        stripedRows
        className={cx(styles.table)}
        emptyMessage="Nog geen wedstrijden gespeeld"
      >
        <Column
          field="challenger_id"
          body={(match: ILadderMatch) => (
            <div className={cx(styles.flexEnd)}>
              <div className={cx(styles.user)}>
                <UserAvatar name={match.challenger.name} size="medium" />
                <span>{match.challenger.name}</span>
              </div>
            </div>
          )}
        />
        <Column
          className={cx(styles.column)}
          body={(match: ILadderMatch) => (
            <Fragment>
              <div className={cx(styles.scoreContainer)}>
                <div
                  className={cx(
                    styles.scoreBox,
                    match.scoreChallenger > match.scoreDefender
                      ? styles.scoreBoxPrimary
                      : styles.scoreBoxWhite,
                  )}
                >
                  {match.scoreChallenger}
                </div>
                -
                <div
                  className={cx(
                    styles.scoreBox,
                    match.scoreChallenger > match.scoreDefender
                      ? styles.scoreBoxWhite
                      : styles.scoreBoxPrimary,
                  )}
                >
                  {match.scoreDefender}
                </div>
              </div>
              {match.playedAt ? (
                <div className={cx(styles.date)}>
                  <span>
                    {new Date(match.playedAt).toLocaleDateString('nl', {
                      timeZone: 'Europe/Amsterdam',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </span>
                  <span>
                    {new Date(match.playedAt).toLocaleTimeString('nl', {
                      timeStyle: 'short',
                      timeZone: 'Europe/Amsterdam',
                    })}
                  </span>
                </div>
              ) : null}
            </Fragment>
          )}
        />
        <Column
          field="defender_id"
          body={(match: ILadderMatch) => (
            <div className={cx(styles.flexStart)}>
              <div className={cx(styles.user)}>
                <UserAvatar name={match.defender.name} size="medium" />
                <span>{match.defender.name}</span>
              </div>
            </div>
          )}
        />
      </DataTable>
    </>
  );
}

export async function getServerSideProps(): Promise<
  GetServerSidePropsResult<{ matches: ILadderMatch[] }>
> {
  return { props: { matches: await listLadderMatches() } };
}
