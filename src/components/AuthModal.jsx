import React, { useState } from 'react';
import { X, Mail, Lock, User, Loader2 } from 'lucide-react';

const AuthModal = ({ isOpen, onClose, onLogin, message }) => {
  const [isSignup, setIsSignup] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    const endpoint = isSignup ? 'http://localhost:5000/api/signup' : 'http://localhost:5000/api/login';

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Something went wrong');
      }

      onLogin(data.user);
      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  if (!isOpen) return null;

  return (
    <div className={`modal-overlay ${isOpen ? 'open' : ''}`} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="auth-modal glass">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
          <h2 className="neon-text" style={{ fontSize: '1.8rem' }}>{isSignup ? 'CREATE ACCOUNT' : 'WELCOME BACK'}</h2>
          <X onClick={onClose} style={{ cursor: 'pointer' }} />
        </div>
        
        {message && <p style={{ color: 'var(--accent-secondary)', fontSize: '0.9rem', marginBottom: '20px', fontWeight: 600 }}>{message}</p>}

        <form onSubmit={handleSubmit}>
          {isSignup && (
            <div className="input-group">
              <label>Full Name</label>
              <div style={{ position: 'relative' }}>
                <User size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input 
                  name="name" 
                  required 
                  placeholder="Sadik Pathan" 
                  style={{ paddingLeft: '45px' }}
                  onChange={handleChange}
                />
              </div>
            </div>
          )}

          <div className="input-group">
            <label>Email Address</label>
            <div style={{ position: 'relative' }}>
              <Mail size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input 
                name="email" 
                type="email" 
                required 
                placeholder="sadikpathan07@gmail.com" 
                style={{ paddingLeft: '45px' }}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="input-group">
            <label>Password</label>
            <div style={{ position: 'relative' }}>
              <Lock size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input 
                name="password" 
                type="password" 
                required 
                placeholder="••••••••" 
                style={{ paddingLeft: '45px' }}
                onChange={handleChange}
              />
            </div>
          </div>

          {error && <p style={{ color: '#ef4444', fontSize: '0.9rem', marginBottom: '15px' }}>{error}</p>}

          <button type="submit" className="btn-primary" style={{ width: '100%', height: '50px', marginBottom: '20px' }} disabled={isLoading}>
            {isLoading ? <Loader2 className="animate-spin" style={{ margin: '0 auto', animation: 'spin 1s linear infinite' }} /> : (isSignup ? 'SIGN UP' : 'LOGIN')}
          </button>
        </form>

        <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          {isSignup ? 'Already have an account?' : "Don't have an account?"}{' '}
          <span 
            onClick={() => setIsSignup(!isSignup)} 
            style={{ color: 'var(--accent-primary)', cursor: 'pointer', fontWeight: 600 }}
          >
            {isSignup ? 'Login' : 'Sign Up'}
          </span>
        </p>
      </div>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .animate-spin { animation: spin 1s linear infinite; }
      `}</style>
    </div>
  );
};

export default AuthModal;
