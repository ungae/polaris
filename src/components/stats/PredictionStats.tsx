import React from "react";

/**
 * Displays total votes, YES/NO percentages, and a confidence bar.
 */
export const PredictionStats = ({ total, yesPercent, noPercent, confidence }) => {
  const barWidthYes = `${yesPercent}%`;
  const barWidthNo = `${noPercent}%`;

  return (
    <section className="flex flex-col gap-4" aria-label="Prediction statistics">
      <div className="flex justify-between items-end">
        <div className="flex flex-col">
          <span className="font-label-caps text-label-caps text-on-surface-variant">TOTAL VOTES</span>
          <span className="font-data-point text-data-point text-primary text-2xl">{total}</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="font-label-caps text-label-caps text-on-surface-variant">YOUR CONFIDENCE</span>
          <span className="font-data-point text-data-point text-accent text-2xl">{confidence}%</span>
        </div>
      </div>
      {/* Gradient bar */}
      <div className="w-full h-3 rounded-full bg-surface-variant overflow-hidden flex border border-outline-variant/30">
        <div className="h-full bg-primary" style={{ width: barWidthYes }} />
        <div className="h-full bg-accent" style={{ width: barWidthNo }} />
      </div>
      <div className="flex justify-between font-data-point text-data-point">
        <span className="text-primary">YES {yesPercent}%</span>
        <span className="text-accent">NO {noPercent}%</span>
      </div>
    </section>
  );
};