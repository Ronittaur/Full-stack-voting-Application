import React, { createContext, useContext, useState, useEffect } from 'react';

const VotingContext = createContext();

const initialParties = [
  { id: 'bjp', name: 'BJP', description: 'Bharatiya Janata Party', logoColor: '#F97316' },
  { id: 'congress', name: 'Congress', description: 'Indian National Congress', logoColor: '#06B6D4' },
  { id: 'rashtravadi', name: 'Rashtravadi', description: 'Nationalist Congress Party', logoColor: '#3B82F6' },
  { id: 'shivsena', name: 'Shivsena', description: 'Shiv Sena', logoColor: '#F59E0B' },
  { id: 'mns', name: 'Ma. na. se.', description: 'Maharashtra Navnirman Sena', logoColor: '#10B981' }
];

export const VotingProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [parties] = useState(initialParties);
  
  // Load votes from localStorage or initialize
  const [votes, setVotes] = useState(() => {
    const saved = localStorage.getItem('votingApp_votes');
    if (saved) return JSON.parse(saved);
    return initialParties.reduce((acc, p) => ({ ...acc, [p.id]: 0 }), {});
  });

  // Load user data to see if they voted
  const [votedUsers, setVotedUsers] = useState(() => {
    const saved = localStorage.getItem('votingApp_votedUsers');
    return saved ? JSON.parse(saved) : [];
  });

  // Save to local storage whenever changing
  useEffect(() => {
    localStorage.setItem('votingApp_votes', JSON.stringify(votes));
  }, [votes]);

  useEffect(() => {
    localStorage.setItem('votingApp_votedUsers', JSON.stringify(votedUsers));
  }, [votedUsers]);

  const login = (username) => {
    const hasVoted = votedUsers.includes(username);
    setUser({ username, hasVoted });
  };

  const logout = () => {
    setUser(null);
  };

  const castVote = (partyId) => {
    if (!user) return { success: false, message: 'Must be logged in to vote.' };
    if (user.hasVoted) return { success: false, message: 'You have already voted.' };

    setVotes(prev => ({
      ...prev,
      [partyId]: prev[partyId] + 1
    }));
    
    const updatedUser = { ...user, hasVoted: true };
    setUser(updatedUser);
    setVotedUsers(prev => [...prev, user.username]);

    return { success: true, message: 'Vote cast successfully!' };
  };

  return (
    <VotingContext.Provider value={{ user, parties, votes, login, logout, castVote }}>
      {children}
    </VotingContext.Provider>
  );
};

export const useVoting = () => useContext(VotingContext);
