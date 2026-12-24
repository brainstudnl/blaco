import { DocumentProps, Head, Html, Main, NextScript } from 'next/document';
import { getSection } from '@blaco/utils/getSection';

export default function Document({ __NEXT_DATA__ }: DocumentProps) {
  return (
    // On <html>, so overlays in <body> get the accent too, from the first paint.
    <Html lang="nl" data-section={getSection(__NEXT_DATA__.page)}>
      <Head />
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
