import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useVoting } from '../context/VotingContext';
import { ShieldCheck } from 'lucide-react';

const Login = () => {
  const [username, setUsername] = useState('');
  const { login, user } = useVoting();
  const navigate = useNavigate();

  // If already logged in, redirect
  if (user) {
    navigate('/vote');
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username.trim()) {
      login(username.trim());
      navigate('/vote');
    }
  };

  return (
    <div className="form-container glass-panel">
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
        <div style={{ background: 'rgba(99, 102, 241, 0.2)', padding: '1rem', borderRadius: '50%' }}>
          <ShieldCheck size={48} color="#8b5cf6" />
        </div>
      </div>
      
      <h2 style={{ marginBottom: '0.5rem' }}>Secure Login</h2>
      <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Authenticate to cast your vote</p>

      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <label htmlFor="username">Voter ID / Full Name</label>
          <input
            type="text"
            id="username"
            className="input-field"
            placeholder="Enter your voter identification"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn-primary">
          Authenticate & Proceed
        </button>
      </form>
    </div>
  );
};

export default Login;
