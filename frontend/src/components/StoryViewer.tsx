import type { StoryGroup } from '../types';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api, mediaUrl } from '../api/client';

export default function StoryViewer({ group, onClose }: { group: StoryGroup; onClose: () => void }) {
  const [index, setIndex] = useState(0);
  const items = group?.items || [];
  const item = items[index];

  useEffect(() => {
    if (!item) return undefined;
    const t = setTimeout(() => {
      if (index < items.length - 1) setIndex(index + 1);
      else onClose();
    }, 5000);
    return () => clearTimeout(t);
  }, [index, item, items.length, onClose]);

  if (!item) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="story-viewer" onClick={(e) => e.stopPropagation()}>
        <div className="story-progress">
          {items.map((_, i) => (
            <span key={i} className={i <= index ? 'filled' : ''} />
          ))}
        </div>
        <p style={{ color: 'white', marginBottom: '0.5rem' }}>@{group.user.username}</p>
        <img src={mediaUrl(item.imageUrl)} alt="Story" />
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.75rem' }}>
          <button onClick={() => (index > 0 ? setIndex(index - 1) : null)} disabled={index === 0}>Prev</button>
          <button onClick={() => (index < items.length - 1 ? setIndex(index + 1) : onClose())}>
            {index < items.length - 1 ? 'Next' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
}
