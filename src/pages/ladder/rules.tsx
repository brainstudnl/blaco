import Head from 'next/head';
import { Prose } from '@blaco/components/Prose';
import Rules from '/public/ladder-rules.mdx';

export default function LadderRulesPage() {
  return (
    <>
      <Head>
        <title>Spelregels ladder | Brainstud Padel</title>
      </Head>
      <Prose>
        <Rules />
      </Prose>
    </>
  );
}
