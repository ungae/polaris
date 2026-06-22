import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { CommentSection } from '../../src/components/CommentSection';
import supabase from '../../src/lib/supabase';

// Mock NextAuth
jest.mock('next-auth/react', () => ({
  useSession: () => ({
    data: { user: { id: 'test-user-id', name: 'Test User' } },
    status: 'authenticated',
  }),
}));

// Mock supabase client using Jest mock implementation
jest.mock('../../src/lib/supabase', () => ({
  __esModule: true,
  default: {
    from: jest.fn(),
  },
}));

import supabase from '../../src/lib/supabase';

const commentsMock = [
  { id: '1', author: 'Alice', content: 'Root', created_at: '2023-01-01', parent_id: null },
  { id: '2', author: 'Bob', content: 'Reply', created_at: '2023-01-02', parent_id: '1' },
];

beforeEach(() => {
  // Setup supabase.from to return a chainable mock
  (supabase.from as jest.Mock).mockImplementation(() => ({
    select: jest.fn().mockReturnValue({
      eq: jest.fn().mockResolvedValue({ data: commentsMock, error: null }),
    }),
  }));
});

test('fetches and renders comments', async () => {
  render(<CommentSection questionId="q1" />);
  // Wait for async load
  await waitFor(() => expect(screen.getByText('Alice')).toBeInTheDocument());
  expect(screen.getByText('Bob')).toBeInTheDocument();
});
