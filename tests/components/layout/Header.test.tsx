import React from 'react';
import { render, screen } from '@testing-library/react';
import Header from '../../../src/components/layout/Header';
import { SessionProvider } from 'next-auth/react';

function renderWithSession(session: any) {
  return render(
    <SessionProvider session={session}>
      <Header />
    </SessionProvider>
  );
}

test('renders login when not authenticated', () => {
  renderWithSession(null);
  expect(screen.getByText(/sign in/i)).toBeInTheDocument();
  expect(screen.queryByText(/logout/i)).not.toBeInTheDocument();
  expect(screen.queryByTestId('badge')).not.toBeInTheDocument();
});

test('renders logout and reputation when authenticated', () => {
  const mockSession = {
    user: { name: 'Ada', reputation: 275 },
  };
  renderWithSession(mockSession);
  expect(screen.getByText(/logout/i)).toBeInTheDocument();
  expect(screen.getByTestId('badge')).toBeInTheDocument();
  expect(screen.queryByText(/sign in/i)).not.toBeInTheDocument();
});

test('header has glass-morphed classes', () => {
  renderWithSession(null);
  const header = screen.getByRole('banner');
  expect(header).toHaveClass('sticky', 'top-0', 'bg-white/5', 'backdrop-blur-md', 'border-b', 'border-white/10');
});
