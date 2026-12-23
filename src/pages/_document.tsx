import { DocumentProps, Head, Html, Main, NextScript } from 'next/document';
import { getPageColour } from '@blaco/utils/getPageColour';

export default function Document({ __NEXT_DATA__ }: DocumentProps) {
  return (
    // On <html>, so overlays in <body> and the overscroll area get the page
    // colour too, from the first paint.
    <Html lang="nl" data-page={getPageColour(__NEXT_DATA__.page)}>
      <Head />
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
