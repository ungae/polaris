/**
 * Reputation tier helper.
 * Returns the tier name and the Tailwind background color class for a given reputation score.
 */
export function getReputationTier(score: number): { tier: string; color: string } {
  if (score < 100) {
    return { tier: 'Comet', color: 'bg-primary/70' };
  }
  if (score < 300) {
    return { tier: 'Nebula', color: 'bg-secondary/70' };
  }
  if (score < 600) {
    return { tier: 'Supernova', color: 'bg-tertiary/70' };
  }
  return { tier: 'Oracle', color: 'bg-surface-container-high/70' };
}
