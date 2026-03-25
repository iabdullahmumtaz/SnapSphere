import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api, mediaUrl } from '../api/client';
import { useAuth } from '../hooks/useAuth';
import type { Post, StoryGroup } from '../types';
import PostCard from '../components/PostCard';
import CreateModal from '../components/CreateModal';
import StoryViewer from '../components/StoryViewer';

export default function FeedPage() {
  const { user, logout } = useAuth();
  const [posts, setPosts] = useState<Post[]>([]);
  const [stories, setStories] = useState<StoryGroup[]>([]);
  const [modal, setModal] = useState<'post' | 'story' | null>(null);
  const [viewStory, setViewStory] = useState<StoryGroup | null>(null);

  const load = () => {
    api<Post[]>('/posts/feed').then(setPosts).catch(console.error);
    api<StoryGroup[]>('/stories').then(setStories).catch(console.error);
  };

  useEffect(() => { load(); }, []);

  return (
    <div className="app-layout">
      <nav className="nav-bar">
        <span className="logo">SnapSphere</span>
        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          <Link to={`/profile/${user?.username}`} style={{ fontSize: '0.85rem' }}>Profile</Link>
          <button onClick={() => setModal('story')} title="Add story">◎</button>
          <button onClick={() => setModal('post')} title="New post">＋</button>
          <button onClick={logout}>Logout</button>
        </div>
      </nav>

      <div className="stories-row">
        <div className="story-ring" onClick={() => setModal('story')} title="Your story">
          <div className="placeholder">+ You</div>
        </div>
        {stories.map((group) => (
          <div key={group.user._id} className="story-ring" onClick={() => setViewStory(group)}
            title={group.user.username}>
            {group.items[0]?.imageUrl ? (
              <img src={mediaUrl(group.items[0].imageUrl)} alt="" />
            ) : (
              <div className="placeholder">{group.user.username[0]}</div>
            )}
          </div>
        ))}
      </div>

      {posts.map((p) => (
        <PostCard key={p._id} post={p} onUpdate={(updated) => setPosts((prev) => prev.map((x) => x._id === updated._id ? updated : x))} />
      ))}
      {posts.length === 0 && (
        <p style={{ textAlign: 'center', padding: '3rem', color: 'var(--muted)' }}>
          No posts yet. Share your first photo!
        </p>
      )}

      {modal && <CreateModal type={modal} onClose={() => { setModal(null); load(); }} />}
      {viewStory && <StoryViewer group={viewStory} onClose={() => setViewStory(null)} />}
    </div>
  );
}
