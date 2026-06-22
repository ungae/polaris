import React from 'react';
import { useSession } from 'next-auth/react';
import { LoginButton } from './LoginButton';
import LogoutButton from './LogoutButton';
import ReputationOrb from './ReputationOrb';

/**
 * Header – sticky glass‑morphed navigation bar.
 * Renders the logo and authentication UI.
 */
const Header: React.FC = () => {
  const { data: session } = useSession();

  const isAuthenticated = !!session?.user;

  return (
    <header
      role="banner"
      className="sticky top-0 bg-white/5 backdrop-blur-md border-b border-white/10 flex items-center justify-between px-4 py-2"
    >
      <a href="/" className="font-display text-xl font-bold text-white">
        Polaris
      </a>
      <div className="flex items-center">
        {isAuthenticated ? (
          <>
            <ReputationOrb user={session.user as any} />
            <LogoutButton />
          </>
        ) : (
          <LoginButton />
        )}
      </div>
    </header>
  );
};

export default Header;
