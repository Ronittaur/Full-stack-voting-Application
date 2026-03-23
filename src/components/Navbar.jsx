import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useVoting } from '../context/VotingContext';
import { Vote, Users, BarChart3, LogIn, LogOut, User } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useVoting();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <Vote size={28} color="#8b5cf6" />
        <span>Votex</span>
      </div>
      
      <div className="nav-links">
        <NavLink to="/" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
          <Users size={18} /> Parties
        </NavLink>
        <NavLink to="/vote" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
          <Vote size={18} /> Vote
        </NavLink>
        <NavLink to="/results" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
          <BarChart3 size={18} /> Results
        </NavLink>
      </div>

      <div>
        {user ? (
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <div className="user-badge">
              <User size={16} />
              {user.username}
            </div>
            <button onClick={handleLogout} className="logout-btn">
              <LogOut size={16} />
            </button>
          </div>
        ) : (
          <NavLink to="/login" className="btn-primary" style={{ textDecoration: 'none', padding: '0.5rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <LogIn size={18} /> Login
          </NavLink>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
