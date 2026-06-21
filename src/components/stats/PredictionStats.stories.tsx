import React from 'react';
import { PredictionStats } from './PredictionStats';

export default {
  title: 'Polaris/PredictionStats',
  component: PredictionStats,
};

export const Default = () => (
  <PredictionStats total={1245} yesPercent={61} noPercent={39} confidence={75} />
);
