import React from 'react';
import { render, screen } from '@testing-library/react';
import ReputationOrb from '../../../src/components/layout/ReputationOrb';

test('renders ReputationOrb with Nebula tier correctly', () => {
  const mockUser = { name: 'Ada', reputation: 275 };
  render(<ReputationOrb user={mockUser} />);

  // Nickname
  expect(screen.getByText('Ada')).toBeInTheDocument();
  // Score
  expect(screen.getByText('275')).toBeInTheDocument();
  // Badge background class for Nebula tier (bg-secondary/70)
  const badge = screen.getByTestId('badge');
  expect(badge).toHaveClass('bg-secondary/70');
});
