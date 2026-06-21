import React from 'react';
import { PredictionActionBox } from './PredictionActionBox';

export default {
  title: 'Components/PredictionActionBox',
  component: PredictionActionBox,
};

export const Default = () => (
  <PredictionActionBox
    questionId="q1"
    userId="user123"
    locked={false}
    onPredictionSubmitted={() => console.log('Submitted')}
  />
);
