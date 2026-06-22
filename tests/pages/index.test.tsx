import React from 'react';
import { render } from '@testing-library/react';
jest.mock('../../src/lib/supabase', () => ({ __esModule: true, default: {} }));
import Home from '../../pages/index';

test('renders grid layout with sidebar', () => {
  const { container } = render(<Home questions={[]} />);
  const grid = container.querySelector('.grid');
  expect(grid).toBeInTheDocument();
  const aside = container.querySelector('aside');
  expect(aside).toBeInTheDocument();
});
