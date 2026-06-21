import React from 'react';
import { render, screen } from '@testing-library/react';
import { HeroQuestion } from '../HeroQuestion';

test('renders hero with category, date and question', () => {
  render(
    <HeroQuestion
      category="Gaming"
      closeDate="Dec 2026"
      question="Will GTA6 release before 2027?"
    />
  );
  // Category is upper‑cased in component
  expect(screen.getByText('GAMING')).toBeInTheDocument();
  expect(screen.getByText('Dec 2026')).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /Will GTA6 release/ })).toBeInTheDocument();
});
