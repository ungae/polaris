import React from 'react';

/**
 * Simple range input used for confidence selection.
 */
export const Slider = ({ value, onChange, disabled = false, min = 0, max = 100 }) => {
  const handleChange = (e) => {
    onChange(Number(e.target.value));
  };
  return (
    <input
      type="range"
      min={min}
      max={max}
      value={value}
      onChange={handleChange}
      disabled={disabled}
      className="w-full h-2 bg-surface-variant rounded-full appearance-none cursor-pointer disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={value}
    />
  );
};