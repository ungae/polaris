import React from 'react';
import { render, screen } from '@testing-library/react';
import { PredictionStats } from '../PredictionStats';

test('renders stats with totals and percentages', () => {
  render(
    <PredictionStats total={1000} yesPercent={60} noPercent={40} confidence={75} />
  );
  expect(screen.getByText('TOTAL VOTES')).toBeInTheDocument();
  expect(screen.getByText('1000')).toBeInTheDocument();
  expect(screen.getByText('YES 60%')).toBeInTheDocument();
});
