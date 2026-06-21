import React from 'react';

/**
 * Simple status badge with variant styling.
 */
export const Badge = ({ variant, children }) => {
  const variantStyles = {
    live: 'bg-primary/20 text-primary border border-primary/30',
    locked: 'bg-error/20 text-error border border-error/30',
    winner: 'bg-accent/20 text-accent border border-accent/30',
  };
  const style = variantStyles[variant] || variantStyles.live;
  return (
    <span className={`px-2 py-1 rounded-full text-label-caps text-xs ${style}`}>
      {children}
    </span>
  );
};