import React from 'react';

export const LoginButton: React.FC = () => {
  return (
    <a
      href="/auth/signin"
      className="text-sm font-medium text-white hover:underline"
      aria-label="Sign in to Polaris"
    >
      Sign In
    </a>
  );
};
