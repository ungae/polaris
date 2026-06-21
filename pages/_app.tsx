import type { AppProps } from 'next/app';
import { SessionProvider } from 'next-auth/react';
import '../src/styles/globals.css';
import { ToastProvider } from '../src/components/common/ToastProvider';

export default function MyApp({ Component, pageProps: { session, ...pageProps } }: AppProps) {
  return (
    <SessionProvider session={session}>
      <ToastProvider>
        <Component {...pageProps} />
      </ToastProvider>
    </SessionProvider>
  );
}
