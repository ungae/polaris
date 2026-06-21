import React from 'react';
import { render, screen } from '@testing-library/react';
import { GradientButton } from '../GradientButton';

test('renders button with gradient classes and responds to click', () => {
  const handleClick = jest.fn();
  render(
    <GradientButton onClick={handleClick}>Click Me</GradientButton>
  );
  const btn = screen.getByRole('button', { name: /Click Me/ });
  expect(btn).toBeInTheDocument();
  expect(btn).toHaveClass('bg-gradient-to-r');
  btn.click();
  expect(handleClick).toHaveBeenCalled();
});
