import Head from 'next/head';
import { Prose } from '@blaco/components/Prose';
import Rules from '/public/rules.mdx';

export default function RulesPage() {
  return (
    <>
      <Head>
        <title>Spelregels toernooien | Blaco</title>
      </Head>
      <Prose title="Het Americano-toernooi">
        <Rules />
      </Prose>
    </>
  );
}
