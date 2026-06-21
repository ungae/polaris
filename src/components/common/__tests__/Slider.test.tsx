import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Slider } from '../Slider';

test('slider reflects value and calls onChange', () => {
  const onChange = jest.fn();
  render(<Slider value={50} onChange={onChange} />);
  const input = screen.getByRole('slider');
  expect(input.value).toBe('50');
  // simulate change
  fireEvent.change(input, { target: { value: '75' } });
  expect(onChange).toHaveBeenCalledWith(75);
});
