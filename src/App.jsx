import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { VotingProvider, useVoting } from './context/VotingContext';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import AboutParties from './pages/AboutParties';
import Voting from './pages/Voting';
import Results from './pages/Results';
import './index.css';

const ProtectedRoute = ({ children }) => {
  const { user } = useVoting();
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

const AppRoutes = () => {
  return (
    <div className="app-container">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<AboutParties />} />
          <Route path="/vote" element={<ProtectedRoute><Voting /></ProtectedRoute>} />
          <Route path="/results" element={<Results />} />
        </Routes>
      </main>
    </div>
  );
};

function App() {
  return (
    <VotingProvider>
      <Router>
        <AppRoutes />
      </Router>
    </VotingProvider>
  );
}

export default App;
