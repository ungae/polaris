import React from 'react';
import { AIOracleSummary } from './AIOracleSummary';

export default {
  title: 'Components/AIOracleSummary',
  component: AIOracleSummary,
};

const markdown = `## Pros\n- Good market timing\n\n## Cons\n- High development cost`;

export const Default = () => <AIOracleSummary summary={markdown} />;
