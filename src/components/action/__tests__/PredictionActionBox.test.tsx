import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { PredictionActionBox } from '../PredictionActionBox';

global.fetch = jest.fn(() =>
  Promise.resolve({ ok: true, json: () => Promise.resolve({ success: true }) } as Response)
);

test('allows prediction selection and submission', async () => {
  const onSuccess = jest.fn();
  render(
    <PredictionActionBox
      questionId="q1"
      userId="user123"
      locked={false}
      onPredictionSubmitted={onSuccess}
    />
  );

  // Select YES
  fireEvent.click(screen.getByText('YES'));
  // Adjust confidence
  const slider = screen.getByRole('slider');
  fireEvent.change(slider, { target: { value: '80' } });
  // Submit
  fireEvent.click(screen.getByRole('button', { name: /예측 제출하기/ }));

  await waitFor(() => expect(onSuccess).toHaveBeenCalled());
});
