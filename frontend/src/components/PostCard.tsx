import type { Comment, Post } from '../types';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { api, mediaUrl } from '../api/client';
import { useAuth } from '../hooks/useAuth';

export default function PostCard({ post, onUpdate }: { post: Post; onUpdate: (p: Post) => void }) {
  const { user } = useAuth();
  const [comment, setComment] = useState('');
  const liked = post._liked ?? post.likes?.some((id) => String(id) === user?.id);

  const toggleLike = async () => {
    const res = await api<{ likes: number; liked: boolean }>(`/posts/${post._id}/like`, { method: 'POST' });
    onUpdate({ ...post, _likeCount: res.likes, _liked: res.liked });
  };

  const addComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;
    const c = await api<Comment>(`/posts/${post._id}/comments`, {
      method: 'POST',
      body: JSON.stringify({ text: comment }),
    });
    onUpdate({ ...post, comments: [...(post.comments || []), c] });
    setComment('');
  };

  const likeCount = post._likeCount ?? post.likes?.length ?? 0;

  return (
    <article className="post-card">
      <header className="post-header">
        {post.user?.avatar ? (
          <img className="avatar" src={mediaUrl(post.user.avatar)} alt="" />
        ) : (
          <div className="avatar" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem' }}>
            {post.user?.username?.[0]?.toUpperCase()}
          </div>
        )}
        <Link to={`/profile/${post.user?.username}`}><strong>{post.user?.username}</strong></Link>
      </header>
      <img className="post-image" src={mediaUrl(post.imageUrl)} alt={post.caption} />
      <div className="post-actions">
        <button onClick={toggleLike} aria-label="Like">{liked ? '❤️' : '🤍'}</button>
        <span>{likeCount} likes</span>
      </div>
      {post.caption && (
        <p className="post-caption"><strong>{post.user?.username}</strong> {post.caption}</p>
      )}
      <div className="comments">
        {post.comments?.slice(-3).map((c) => (
          <p key={c._id}><strong>{c.user?.username}</strong> {c.text}</p>
        ))}
      </div>
      <form className="comment-form" onSubmit={addComment}>
        <input placeholder="Add a comment..." value={comment} onChange={(e) => setComment(e.target.value)} />
        <button type="submit" style={{ color: 'var(--accent)', fontWeight: 600 }} disabled={!comment.trim()}>Post</button>
      </form>
    </article>
  );
}
