import React from 'react';
import { render, screen } from '@testing-library/react';
import StarCharts from '../../src/components/StarCharts';

test('renders top users list', () => {
  const users = [
    { name: 'Alice', reputation: 120 },
    { name: 'Bob', reputation: 95 },
  ];
  render(<StarCharts users={users} />);
  expect(screen.getByText('Alice')).toBeInTheDocument();
  expect(screen.getByText('120')).toBeInTheDocument();
  expect(screen.getByText('Bob')).toBeInTheDocument();
});
