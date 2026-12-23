import { GetServerSidePropsResult, InferGetServerSidePropsType } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import { StandingsTable } from '@blaco/components/StandingsTable';
import { IRankedPlayer, getRanking } from '@blaco/services/RankingService';

export default function Home({
  ranking,
}: InferGetServerSidePropsType<typeof getServerSideProps>) {
  return (
    <>
      <Head>
        <title>Ranglijst | Brainstud Padel</title>
      </Head>
      <h1>Ranglijst</h1>
      <p className="intro">
        De punten van alle toernooien bij elkaar.{' '}
        <Link href="/tournaments">Bekijk de toernooien</Link>
      </p>

      <StandingsTable
        standings={ranking}
        showTournaments
        emptyMessage="Nog geen wedstrijden gespeeld. Start een toernooi om de ranglijst te vullen."
      />
    </>
  );
}

export async function getServerSideProps(): Promise<
  GetServerSidePropsResult<{ ranking: IRankedPlayer[] }>
> {
  return { props: { ranking: await getRanking() } };
}
