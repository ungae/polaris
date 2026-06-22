import React, { useEffect, useState } from 'react';
import supabase from '../lib/supabase';
import { CommentItem, Comment } from './CommentItem';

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
  const [comments, setComments] = useState<Comment[]>([]);
  const [newContent, setNewContent] = useState('');

  const fetchComments = async () => {
    const { data, error } = await supabase
      .from('comments')
      .select('*')
      .eq('question_id', questionId);
    if (error) {
      console.error('Error loading comments', error);
      return;
    }
    if (data) {
      const tree = buildCommentTree(data as Comment[]);
      setComments(tree);
    }
  };

  useEffect(() => {
    fetchComments();
  }, [questionId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newContent.trim()) return;
    const { error } = await supabase.from('comments').insert([
      {
        question_id: questionId,
        author: 'anonymous', // placeholder – replace with real user later
        content: newContent,
        parent_id: null,
      },
    ]);
    if (error) {
      console.error('Error adding comment', error);
      return;
    }
    setNewContent('');
    fetchComments();
  };

  return (
    <section className="mt-8">
      <h2 className="text-xl font-bold mb-4">Discussion</h2>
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
      <div>
        {comments.map(comment => (
          <CommentItem key={comment.id} comment={comment} children={comment.children} />
        ))}
      </div>
    </section>
  );
};
