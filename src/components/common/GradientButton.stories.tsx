import React from 'react';
import { GradientButton } from './GradientButton';

export default {
  title: 'Polaris/GradientButton',
  component: GradientButton,
};

export const Primary = () => (
  <GradientButton onClick={() => alert('Clicked')}>Primary CTA</GradientButton>
);
