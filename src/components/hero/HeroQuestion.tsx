import React from "react";

/**
 * Hero section for the prediction detail page.
 * Includes a nebula glow animation behind the headline.
 */
export const HeroQuestion = ({ category, closeDate, question }) => {
  return (
    <section className="relative py-8 md:py-12">
      {/* Nebula glow – respects reduced‑motion */}
      <div className="absolute inset-0 pointer-events-none animate-nebula bg-gradient-to-r from-primary to-accent opacity-10 rounded-2xl" />
      <div className="relative max-w-4xl mx-auto px-4 md:px-0 flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <span className="bg-surface-container px-3 py-1 rounded-full text-label-caps text-on-surface-variant border border-outline-variant">
            {category.toUpperCase()}
          </span>
          <span className="bg-surface-container px-3 py-1 rounded-full text-label-caps text-on-surface-variant border border-outline-variant flex items-center gap-1">
            <span className="material-symbols-outlined text-sm">schedule</span>
            {closeDate}
          </span>
        </div>
        <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-primary-fixed leading-tight">
          {question}
        </h1>
      </div>
    </section>
  );
};