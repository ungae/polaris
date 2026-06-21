import { render, fireEvent } from '@testing-library/react';
import LogoutButton from '../../../src/components/layout/LogoutButton';
import { signOut } from 'next-auth/react';

jest.mock('next-auth/react', () => ({
  signOut: jest.fn(),
}));

describe('LogoutButton', () => {
  it('calls signOut on click', () => {
    const { getByRole } = render(<LogoutButton />);
    const button = getByRole('button', { name: /sign out of polaris/i });
    fireEvent.click(button);
    expect(signOut).toHaveBeenCalled();
  });
});
