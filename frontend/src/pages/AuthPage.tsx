import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function AuthPage() {
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState('login');
  const [error, setError] = useState('');
  const [form, setForm] = useState({ username: '', name: '', email: '', password: '' });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      if (mode === 'login') await login(form.email, form.password);
      else await register(form);
      navigate('/');
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    }
  };

  return (
    <div className="auth-layout">
      <div className="auth-box">
        <h1 className="auth-logo">SnapSphere</h1>
        {error && <p style={{ color: 'crimson', marginBottom: '1rem', fontSize: '0.9rem' }}>{error}</p>}
        <form onSubmit={submit}>
          {mode === 'register' && (
            <>
              <input placeholder="Username" style={{ marginBottom: '0.5rem' }} value={form.username}
                onChange={(e) => setForm({ ...form, username: e.target.value })} required />
              <input placeholder="Full name" style={{ marginBottom: '0.5rem' }} value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            </>
          )}
          <input type="email" placeholder="Email" style={{ marginBottom: '0.5rem' }} value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          <input type="password" placeholder="Password" style={{ marginBottom: '1rem' }} value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })} required />
          <button type="submit" className="btn-primary">{mode === 'login' ? 'Log in' : 'Sign up'}</button>
        </form>
        <p style={{ textAlign: 'center', marginTop: '1rem', fontSize: '0.9rem', color: 'var(--muted)' }}>
          <button onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>
            {mode === 'login' ? 'Create an account' : 'Back to login'}
          </button>
        </p>
      </div>
    </div>
  );
}
