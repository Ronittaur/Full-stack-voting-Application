import React from 'react';
import { useVoting } from '../context/VotingContext';

const AboutParties = () => {
  const { parties } = useVoting();

  const getPartyIcon = (name) => {
    return name.slice(0, 2).toUpperCase();
  };

  return (
    <div>
      <h1 className="page-title">Political Parties Overview</h1>
      <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '3rem', fontSize: '1.2rem' }}>
        Learn about the competing parties before making your decision.
      </p>

      <div className="parties-grid">
        {parties.map(party => (
          <div 
            key={party.id} 
            className="party-card glass-panel"
            style={{ '--brand-color': party.logoColor }}
          >
            <div className="party-logo" style={{ background: party.logoColor }}>
              {getPartyIcon(party.name)}
            </div>
            <h3 className="party-name">{party.name}</h3>
            <p className="party-desc">{party.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AboutParties;
