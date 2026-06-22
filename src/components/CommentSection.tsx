import React, { useEffect, useState } from 'react';
import supabase from '../lib/supabase';
import { CommentItem, Comment } from './CommentItem';
import { useSession } from 'next-auth/react';

type Props = {
  questionId: string;
};

// Helper to build a tree from flat list
function buildCommentTree(comments: Comment[]): Comment[] {
  const map = new Map<string, Comment>();
  const roots: Comment[] = [];
  comments.forEach(c => {
    c.children = [];
    map.set(c.id, c);
  });
  comments.forEach(c => {
    if (c.parent_id) {
      const parent = map.get(c.parent_id);
      if (parent) {
        parent.children?.push(c);
      } else {
        roots.push(c);
      }
    } else {
      roots.push(c);
    }
  });
  return roots;
}

export const CommentSection: React.FC<Props> = ({ questionId }) => {
  const { data: session } = useSession();
  const [comments, setComments] = useState<Comment[]>([]);
  const [newContent, setNewContent] = useState('');

  const fetchComments = async () => {
    const { data, error } = await supabase
      .from('comments')
      .select('*, user:users(name, reputation)')
      .eq('question_id', questionId);
    if (error) {
      console.error('Error loading comments', error);
      return;
    }
    if (data) {
      // Map the joined user data to author if needed, or leave as is if CommentItem handles it
      const mapped = data.map(c => ({
        ...c,
        author: c.user?.name || 'Anonymous'
      }));
      const tree = buildCommentTree(mapped as Comment[]);
      setComments(tree);
    }
  };

  useEffect(() => {
    fetchComments();
  }, [questionId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newContent.trim() || !session?.user) return;
    
    try {
      const res = await fetch('/api/comments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          questionId,
          userId: (session.user as any).id,
          content: newContent,
          parentId: null
        })
      });
      
      if (!res.ok) {
        throw new Error('Failed to post comment');
      }
      
      setNewContent('');
      fetchComments();
    } catch (err) {
      console.error('Error adding comment', err);
    }
  };

  return (
    <section className="mt-8">
      <h2 className="text-xl font-bold mb-4">Discussion</h2>
      {session ? (
        <form onSubmit={handleSubmit} className="mb-6">
          <textarea
            value={newContent}
            onChange={e => setNewContent(e.target.value)}
            placeholder="Add a comment..."
            className="w-full p-2 border rounded mb-2"
            rows={3}
          />
          <button type="submit" className="px-4 py-2 bg-primary text-white rounded">
            Submit
          </button>
        </form>
      ) : (
        <div className="mb-6 p-4 bg-gray-100 rounded text-gray-600">
          Please sign in to join the discussion.
        </div>
      )}
      <div>
        {comments.map(comment => (
          <CommentItem key={comment.id} comment={comment} children={comment.children} />
        ))}
      </div>
    </section>
  );
};
