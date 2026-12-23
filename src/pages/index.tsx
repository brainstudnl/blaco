import { GetServerSidePropsResult, InferGetServerSidePropsType } from 'next';
import Head from 'next/head';
import { PageHeader } from '@blaco/components/PageHeader';
import { StandingsTable } from '@blaco/components/StandingsTable';
import { IRankedPlayer, getRanking } from '@blaco/services/RankingService';

export default function Home({
  ranking,
}: InferGetServerSidePropsType<typeof getServerSideProps>) {
  return (
    <>
      <Head>
        <title>Ranglijst | Blaco</title>
      </Head>
      <PageHeader
        title="Ranglijst"
        links={[
          { href: '/tournaments', label: 'Bekijk de toernooien' },
          { href: '/rules', label: 'Spelregels' },
        ]}
      >
        <p>
          De punten van alle toernooien bij elkaar. Wie bovenaan staat, mag
          opscheppen.
        </p>
      </PageHeader>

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
