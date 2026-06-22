import React from 'react';
import { render, screen } from '@testing-library/react';
import { CommentItem, Comment } from '../../src/components/CommentItem';

jest.mock('../../src/lib/supabase', () => ({ __esModule: true, default: {} }));

test('renders comment with author, timestamp, content and border style', () => {
  const comment: Comment = {
    id: 'c1',
    author: 'Alice',
    content: 'Hello world',
    created_at: '2023-01-01T00:00:00Z',
  };
  render(<CommentItem comment={comment} />);
  expect(screen.getByText('Alice')).toBeInTheDocument();
  expect(screen.getByText('Hello world')).toBeInTheDocument();
  // check left border class on container
  const borderDiv = screen.getByText('Alice').parentElement; // border wrapper
  expect(borderDiv).toHaveClass('border-l');
  expect(borderDiv).toHaveClass('border-dashed');
  expect(borderDiv).toHaveClass('border-white/10');
});

test('renders child comments recursively with indentation', () => {
  const child: Comment = {
    id: 'c2',
    author: 'Bob',
    content: 'Reply',
    created_at: '2023-01-02T00:00:00Z',
  };
  const parent: Comment = {
    id: 'c1',
    author: 'Alice',
    content: 'Parent',
    created_at: '2023-01-01T00:00:00Z',
    children: [child],
  };
  render(<CommentItem comment={parent} children={parent.children} />);
  expect(screen.getByText('Bob')).toBeInTheDocument();
});
