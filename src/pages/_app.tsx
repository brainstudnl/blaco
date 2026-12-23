import type { AppProps } from 'next/app';
import 'primeicons/primeicons.css';
import '../styles/primereact.css';
import { PrimeReactProvider } from 'primereact/api';
import { Layout } from '@blaco/components/Layout';
import { setDutchLocale } from '@blaco/utils/setDutchLocale';
import '../styles/fonts.css';
import '../styles/globals.css';
import '../styles/tokens.css';

setDutchLocale();

export default function App({ Component, pageProps }: AppProps) {
  return (
    <PrimeReactProvider value={{ locale: 'nl' }}>
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </PrimeReactProvider>
  );
}
