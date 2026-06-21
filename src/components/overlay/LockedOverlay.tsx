import React from 'react';
import { GradientButton } from '../common/GradientButton';

/**
 * Glassmorphism overlay displayed when a discussion is locked.
 */
export const LockedOverlay = ({ unlockTime, onPredictNow }) => {
  return (
    <div className="absolute inset-0 bg-surface/80 backdrop-blur-md flex flex-col items-center justify-center text-center p-6 z-10 border border-white/5">
      <div className="w-16 h-16 bg-surface-container rounded-full flex items-center justify-center mb-4 border border-outline-variant/50 shadow-lg">
        <span className="material-symbols-outlined text-3xl text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>lock</span>
      </div>
      <h3 className="font-headline-md text-headline-md text-on-surface mb-2">Insight Requires Participation</h3>
      {unlockTime && (
        <p className="font-body-md text-body-md text-on-surface-variant mb-4">
          Discussion unlocks at {new Date(unlockTime).toLocaleString()}
        </p>
      )}
      <GradientButton onClick={onPredictNow}>Predict Now</GradientButton>
    </div>
  );
};