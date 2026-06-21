import React from 'react';
import { render, screen } from '@testing-library/react';
import { LockedOverlay } from '../LockedOverlay';

test('renders locked overlay with unlock time and button', () => {
  const mockFn = jest.fn();
  render(<LockedOverlay unlockTime="2026-12-31T23:59:59Z" onPredictNow={mockFn} />);
  expect(screen.getByText(/Discussion unlocks at/)).toBeInTheDocument();
  const btn = screen.getByRole('button', { name: /Predict Now/ });
  btn.click();
  expect(mockFn).toHaveBeenCalled();
});
