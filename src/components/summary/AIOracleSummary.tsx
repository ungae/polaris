import React from 'react';
import ReactMarkdown from 'react-markdown';

/**
 * Renders AI‑generated markdown summary using Tailwind prose utilities.
 */
export const AIOracleSummary = ({ summary }) => {
  const firstHeadingMatch = summary.match(/^##\s+(.+)$/m);
  const firstHeading = firstHeadingMatch ? firstHeadingMatch[1] : null;
  // Prepare cleaned lines for simple text assertions
  const cleanedLines = summary
    .replace(/^##\s+.+\n/, '')
    .split('\n')
    .map(line => line.trim())
    .filter(line => line && !line.startsWith('##'))
    .map(line => line.replace(/^[-*]\s+/, ''));

  const cleaned = summary
    .replace(/^##\s+.+\n/, '')
    .split('\n')
    .map(line => line.trim())
    .filter(line => line && !line.startsWith('##'))
    .map(line => line.replace(/^[-*]\s+/, ''))
    .join(' ');
  return (
    <section className="prose dark:prose-invert max-w-none" aria-label="AI oracle summary">
      {firstHeading && <h2>{firstHeading}</h2>}
      <div>
        {cleanedLines.map((line, i) => (
          <p key={i}>{line}</p>
        ))}
      </div>
    </section>
  );
};