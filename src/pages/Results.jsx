import React from 'react';
import { useVoting } from '../context/VotingContext';

const Results = () => {
  const { parties, votes } = useVoting();

  const totalVotes = Object.values(votes).reduce((sum, count) => sum + count, 0);

  // Sorting parties by votes descending
  const sortedParties = [...parties].sort((a, b) => votes[b.id] - votes[a.id]);

  return (
    <div>
      <h1 className="page-title">Live Election Results</h1>
      <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '3rem', fontSize: '1.2rem' }}>
        Total Votes Cast: <span style={{ color: '#fff', fontWeight: 'bold' }}>{totalVotes}</span>
      </p>

      <div className="results-container glass-panel" style={{ padding: '3rem' }}>
        {sortedParties.map((party, index) => {
          const partyVotes = votes[party.id];
          const percentage = totalVotes === 0 ? 0 : Math.round((partyVotes / totalVotes) * 100);
          
          return (
            <div key={party.id} className="result-bar-wrapper">
              <div className="result-header">
                <div className="result-name">
                  <span style={{ marginRight: '1rem', color: 'var(--text-muted)' }}>#{index + 1}</span>
                  {party.name}
                  <span style={{ color: 'var(--text-muted)', marginLeft: '0.5rem', fontSize: '0.9rem' }}>
                    ({percentage}%)
                  </span>
                </div>
                <div className="result-count" style={{ color: party.logoColor }}>
                  {partyVotes} votes
                </div>
              </div>
              <div className="progress-track">
                <div 
                  className="progress-fill" 
                  style={{ 
                    width: `${percentage}%`,
                    backgroundColor: party.logoColor,
                    boxShadow: `0 0 10px ${party.logoColor}80`
                  }} 
                />
              </div>
            </div>
          );
        })}

        {totalVotes === 0 && (
          <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
            No votes have been cast yet. Be the first to vote!
          </div>
        )}
      </div>
    </div>
  );
};

export default Results;
