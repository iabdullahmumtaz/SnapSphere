import { useState } from 'react';
import { api } from '../api/client';

export default function CreateModal({ type, onClose }: { type: 'post' | 'story'; onClose: () => void }) {
  const [file, setFile] = useState<File | null>(null);
  const [caption, setCaption] = useState('');
  const [preview, setPreview] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const onFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) {
      setError('Select an image');
      return;
    }
    setLoading(true);
    setError('');
    const fd = new FormData();
    fd.append('image', file);
    if (type === 'post') fd.append('caption', caption);
    try {
      await api(type === 'post' ? '/posts' : '/stories', { method: 'POST', body: fd });
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2 style={{ marginBottom: '1rem' }}>{type === 'post' ? 'New post' : 'New story'}</h2>
        {error && <p style={{ color: 'crimson', marginBottom: '0.5rem' }}>{error}</p>}
        <form onSubmit={submit}>
          <input type="file" accept="image/*" onChange={onFile} style={{ marginBottom: '1rem' }} />
          {preview && <img src={preview} alt="" style={{ width: '100%', borderRadius: 8, marginBottom: '1rem' }} />}
          {type === 'post' && (
            <textarea placeholder="Write a caption..." rows={3} value={caption}
              onChange={(e) => setCaption(e.target.value)} style={{ marginBottom: '1rem' }} />
          )}
          {type === 'story' && (
            <p style={{ color: 'var(--muted)', fontSize: '0.85rem', marginBottom: '1rem' }}>
              Stories disappear after 24 hours.
            </p>
          )}
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Sharing...' : 'Share'}
          </button>
        </form>
      </div>
    </div>
  );
}
