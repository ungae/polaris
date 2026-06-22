import type { AppProps } from 'next/app';
import { SessionProvider } from 'next-auth/react';
if (process.env.NODE_ENV !== 'test') {
  // Dynamically require CSS only in non-test environments to avoid Jest parsing errors
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  require('../src/styles/globals.css');
}
import { ToastProvider } from '../src/components/common/ToastProvider';
import Header from '../src/components/layout/Header';

export default function MyApp({ Component, pageProps: { session, ...pageProps } }: AppProps) {
  return (
    <SessionProvider session={session}>
      <ToastProvider>
        <Header />
        <Component {...pageProps} />
      </ToastProvider>
    </SessionProvider>
  );
}
