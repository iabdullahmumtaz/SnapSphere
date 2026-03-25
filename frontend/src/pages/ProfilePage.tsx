import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api, mediaUrl } from '../api/client';
import type { Post, User } from '../types';
import PostCard from '../components/PostCard';

interface ProfileResponse {
  user: User;
}

export default function ProfilePage() {
  const { username } = useParams();
  const [profile, setProfile] = useState<User | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    if (!username) return;
    api<ProfileResponse>(`/auth/${username}`).then((d) => setProfile(d.user)).catch(console.error);
    api<Post[]>(`/posts/user/${username}`).then(setPosts).catch(console.error);
  }, [username]);

  if (!profile) return <div className="app-layout" style={{ padding: '2rem' }}>Loading profile…</div>;

  return (
    <div className="app-layout">
      <nav className="nav-bar">
        <Link to="/" className="logo">← Feed</Link>
      </nav>
      <header className="profile-header">
        {profile.avatar ? (
          <img className="avatar lg" src={mediaUrl(profile.avatar)} alt="" />
        ) : (
          <div className="avatar lg">{profile.username[0]?.toUpperCase()}</div>
        )}
        <div>
          <h1>@{profile.username}</h1>
          {profile.name && <p style={{ color: 'var(--muted)' }}>{profile.name}</p>}
          {profile.bio && <p style={{ marginTop: '0.5rem' }}>{profile.bio}</p>}
        </div>
      </header>
      <h2 style={{ padding: '0 1rem', marginBottom: '1rem' }}>Posts</h2>
      {posts.map((p) => (
        <PostCard key={p._id} post={p} onUpdate={(updated) => setPosts((prev) => prev.map((x) => x._id === updated._id ? updated : x))} />
      ))}
      {posts.length === 0 && <p style={{ textAlign: 'center', color: 'var(--muted)', padding: '2rem' }}>No posts yet.</p>}
    </div>
  );
}
