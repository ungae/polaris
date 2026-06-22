import React from 'react';
import { render, screen } from '@testing-library/react';
import UserStreak from '../../src/components/UserStreak';

test('displays streak value', () => {
  render(<UserStreak streak={7} />);
  expect(screen.getByText('7 days')).toBeInTheDocument();
});
