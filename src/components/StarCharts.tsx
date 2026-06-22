import React from 'react';

type User = {
  name: string;
  reputation: number;
};

type Props = {
  users: User[];
};

const StarCharts: React.FC<Props> = ({ users }) => {
  const topUsers = users.slice(0, 5);
  return (
    <div className="bg-white/5 p-4 rounded-lg border border-white/10">
      <h2 className="text-sm font-semibold mb-2 text-white">Top Star Charts</h2>
      <ul className="space-y-1">
        {topUsers.map((u, idx) => (
          <li key={idx} className="flex justify-between text-xs text-white/80">
            <span>{u.name}</span>
            <span>{u.reputation}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default StarCharts;
