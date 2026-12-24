import Head from 'next/head';
import { Prose } from '@blaco/components/Prose';
import Rules from '/public/ladder-rules.mdx';

export default function LadderRulesPage() {
  return (
    <>
      <Head>
        <title>Spelregels ladder | Blaco</title>
      </Head>
      <Prose title="De laddercompetitie">
        <Rules />
      </Prose>
    </>
  );
}
