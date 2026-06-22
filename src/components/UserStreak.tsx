import React from 'react';

type Props = {
  streak: number;
};

const UserStreak: React.FC<Props> = ({ streak }) => {
  return (
    <div className="bg-white/5 p-4 rounded-lg border border-white/10 mt-4">
      <h2 className="text-sm font-semibold text-white mb-1">Current Streak</h2>
      <p className="text-lg font-bold text-white">{streak} days</p>
    </div>
  );
};

export default UserStreak;
