import React from 'react';
import { getReputationTier } from '../../lib/reputation';

type User = {
  name: string;
  reputation: number;
};

type ReputationOrbProps = {
  user: User;
};

/**
 * ReputationOrb – displays a user's nickname, reputation score, and a tier badge.
 * The badge's background color and animation depend on the reputation tier.
 */
const ReputationOrb: React.FC<ReputationOrbProps> = ({ user }) => {
  const { tier, color } = getReputationTier(user.reputation);

  const animationMap: Record<string, string> = {
    Comet: 'animate-pulse',
    Nebula: 'animate-spin',
    Supernova: 'animate-glow',
    Oracle: 'animate-shimmer',
  };

  const animationClass = animationMap[tier] ?? '';

  return (
    <div
      className="flex items-center space-x-2"
      aria-label={`Reputation ${tier}, score ${user.reputation}`}
    >
      <span
        data-testid="badge"
        className={`inline-block h-4 w-4 rounded-full ${color} ${animationClass}`}
      ></span>
      <span>{user.name}</span>
      <span>{user.reputation}</span>
    </div>
  );
};

export default ReputationOrb;
