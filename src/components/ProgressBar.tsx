import React from 'react';

type Props = {
  percentage: number; // 0-100
};

const ProgressBar: React.FC<Props> = ({ percentage }) => {
  const pct = Math.min(Math.max(percentage, 0), 100);
  return (
    <div className="bg-primary/20 h-2 rounded-full overflow-hidden mt-4">
      <div className="bg-primary h-full" style={{ width: `${pct}%` }} />
    </div>
  );
};

export default ProgressBar;
