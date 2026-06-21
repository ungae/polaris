import React from 'react';
import { render, screen } from '@testing-library/react';
import { LoginButton } from '../../../src/components/layout/LoginButton';

test('renders Sign In link with correct href and classes', () => {
  render(<LoginButton />);
  const link = screen.getByRole('link', { name: /Sign In/i });
  expect(link).toBeInTheDocument();
  expect(link).toHaveAttribute('href', '/auth/signin');
  expect(link).toHaveClass('text-sm');
  expect(link).toHaveClass('font-medium');
  expect(link).toHaveClass('text-white');
  expect(link).toHaveClass('hover:underline');
});
