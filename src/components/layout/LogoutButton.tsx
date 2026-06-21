import React from 'react';
import { signOut } from 'next-auth/react';

/**
 * LogoutButton – renders a button that signs the user out when clicked.
 * Tailwind classes match the header styling.
 */
const LogoutButton: React.FC = () => {
  return (
    <button
      type="button"
      aria-label="Sign out of Polaris"
      className="ml-2 text-sm font-medium text-white hover:underline"
      onClick={() => signOut()}
    >
      Logout
    </button>
  );
};

export default LogoutButton;
