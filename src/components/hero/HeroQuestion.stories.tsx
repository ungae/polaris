import React from 'react';
import { HeroQuestion } from './HeroQuestion';

export default {
  title: 'Polaris/HeroQuestion',
  component: HeroQuestion,
};

export const Default = () => (
  <HeroQuestion
    category="Gaming"
    closeDate="Dec 2026"
    question="Will GTA6 release before 2027?"
  />
);
