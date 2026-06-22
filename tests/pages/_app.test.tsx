import React from 'react';
import { render, screen } from '@testing-library/react';
import { SessionProvider } from 'next-auth/react';
import { ToastProvider } from '../../src/components/common/ToastProvider';

// Mock the global CSS import used in the App component to avoid Jest parsing errors.

import MyApp from '../../pages/_app';

function DummyPage() {
  return <div>Dummy page</div>;
}

test('Header is rendered in MyApp', () => {
  render(
    <SessionProvider session={null}>
      <ToastProvider>
        <MyApp Component={DummyPage} pageProps={{}} />
      </ToastProvider>
    </SessionProvider>
  );
  expect(screen.getByRole('banner')).toBeInTheDocument();
});
