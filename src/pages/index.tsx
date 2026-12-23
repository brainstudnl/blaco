import { GetServerSidePropsResult, InferGetServerSidePropsType } from 'next';
import Head from 'next/head';
import { EmptyState } from '@blaco/components/EmptyState';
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

      {ranking.length ? (
        <StandingsTable standings={ranking} overall />
      ) : (
        <EmptyState>
          Nog geen uitslagen. Start een toernooi of vul een uitslag in, dan
          verschijnt hier de ranglijst.
        </EmptyState>
      )}
    </>
  );
}

export async function getServerSideProps(): Promise<
  GetServerSidePropsResult<{ ranking: IRankedPlayer[] }>
> {
  return { props: { ranking: await getRanking() } };
}
