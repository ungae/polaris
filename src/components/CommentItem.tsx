import React from 'react';

export type Comment = {
  id: string;
  author: string;
  content: string;
  created_at: string;
  parent_id?: string | null;
  children?: Comment[];
};

type Props = {
  comment: Comment;
  children?: Comment[]; // alias for comment.children
};

export const CommentItem: React.FC<Props> = ({ comment, children }) => {
  const childComments = children ?? comment.children ?? [];
  return (
    <div className="mb-4">
      <div className="border-l border-dashed border-white/10 opacity-10 pl-4">
        <p className="font-medium" aria-label={`author: ${comment.author}`}>
          {comment.author}
        </p>
        <p className="text-sm text-gray-400" aria-label={`created at: ${comment.created_at}`}>
          {new Date(comment.created_at).toLocaleString()}
        </p>
        <p className="mt-1" aria-label="content">
          {comment.content}
        </p>
      </div>
      {childComments.length > 0 && (
        <div className="ml-4 mt-2">
          {childComments.map(child => (
            <CommentItem key={child.id} comment={child} children={child.children} />
          ))}
        </div>
      )}
    </div>
  );
};
