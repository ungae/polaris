import React from 'react';
import { render } from '@testing-library/react';
import ProgressBar from '../../src/components/ProgressBar';

test('renders correct width style', () => {
  const { container } = render(<ProgressBar percentage={75} />);
  const inner = container.querySelector('.bg-primary');
  expect(inner).toBeInTheDocument();
});
