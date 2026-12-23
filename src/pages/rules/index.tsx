import Head from 'next/head';
import { Prose } from '@blaco/components/Prose';
import Rules from '/public/rules.mdx';

export default function RulesPage() {
  return (
    <>
      <Head>
        <title>Spelregels padel | Brainstud Padel</title>
      </Head>
      <Prose>
        <Rules />
      </Prose>
    </>
  );
}
