import React from 'react';

interface GradientButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
}

/**
 * Simple gradient button – props forwarded to the underlying <button> element.
 */
export const GradientButton = ({ children, className = '', disabled, ...rest }: GradientButtonProps) => {
  const base = `bg-gradient-to-r from-primary to-accent text-on-primary font-headline-md py-2 px-6 rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary`;
  return (
    <button className={`${base} ${className}`} disabled={disabled} {...rest}>
      {children}
    </button>
  );
};
