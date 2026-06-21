import React from 'react';
import { render, screen } from '@testing-library/react';
import { AIOracleSummary } from '../AIOracleSummary';

test('renders markdown summary', () => {
  const markdown = "## Pros\n- Good market timing\n\n## Cons\n- High development cost";
  render(<AIOracleSummary summary={markdown} />);
  // Check that the heading from markdown appears
  expect(screen.getByRole('heading', { name: /Pros/ })).toBeInTheDocument();
  expect(screen.getByText('Good market timing')).toBeInTheDocument();
});
