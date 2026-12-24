import { GetServerSidePropsResult, InferGetServerSidePropsType } from 'next';
import Head from 'next/head';
import { Prose } from '@blaco/components/Prose';
import { getLadderSettings } from '@blaco/services/LadderService';
import Rules from '/public/ladder-rules.mdx';

export default function LadderRulesPage({
  winningScore,
}: InferGetServerSidePropsType<typeof getServerSideProps>) {
  return (
    <>
      <Head>
        <title>Spelregels ladder | Blaco</title>
      </Head>
      <Prose title="De laddercompetitie">
        <Rules winningScore={winningScore} />
      </Prose>
    </>
  );
}

export async function getServerSideProps(): Promise<
  GetServerSidePropsResult<{ winningScore: number }>
> {
  return { props: await getLadderSettings() };
}
