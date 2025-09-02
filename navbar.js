// src/components/Navbar.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './navbar.css';

const Navbar = ({ username, onLogout }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-left">
          <span className="navbar-brand">EXCELATICS</span>
        </div>
        <div className="navbar-right">
          <span className="navbar-username">Welcome, {username}</span>
          <button
            onClick={() => navigate('/upload-history')}
            className="navbar-button"
          >
            Upload History
          </button>
          <button onClick={handleLogout} className="navbar-logout">
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
