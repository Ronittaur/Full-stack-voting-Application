import React, { useState } from 'react';
import { useVoting } from '../context/VotingContext';
import { CheckCircle2, UserCheck } from 'lucide-react';

const Voting = () => {
  const { parties, user, castVote } = useVoting();
  const [message, setMessage] = useState(null);

  const handleVote = (partyId) => {
    const response = castVote(partyId);
    setMessage(response);
  };

  if (user?.hasVoted) {
    return (
      <div className="form-container glass-panel">
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
          <div style={{ background: 'rgba(16, 185, 129, 0.2)', padding: '1rem', borderRadius: '50%' }}>
            <CheckCircle2 size={48} color="#10b981" />
          </div>
        </div>
        <h2 style={{ marginBottom: '1rem' }}>Vote Cast Successfully</h2>
        <p style={{ color: 'var(--text-muted)' }}>
          Thank you, {user.username}. You have already exercised your voting right.
        </p>
      </div>
    );
  }

  return (
    <div>
      <h1 className="page-title">Digital Ballot</h1>
      <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '3rem', fontSize: '1.2rem' }}>
        Welcome <span style={{ color: 'var(--text-main)', fontWeight: 'bold' }}>{user.username}</span>, select your preferred party.
      </p>

      {message && !message.success && (
        <div style={{ padding: '1rem', background: 'rgba(239, 68, 68, 0.2)', color: '#f87171', borderRadius: '8px', marginBottom: '2rem', textAlign: 'center' }}>
          {message.message}
        </div>
      )}

      <div className="parties-grid">
        {parties.map(party => (
          <div 
            key={party.id} 
            className="party-card glass-panel"
            style={{ '--brand-color': party.logoColor }}
          >
            <div className="party-logo" style={{ background: party.logoColor }}>
              {party.name.slice(0, 2).toUpperCase()}
            </div>
            <h3 className="party-name">{party.name}</h3>
            
            <button 
              className="vote-btn"
              onClick={() => handleVote(party.id)}
            >
              Vote for {party.name}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Voting;
