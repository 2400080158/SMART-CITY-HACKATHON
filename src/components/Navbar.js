import React from 'react';
export default function Navbar({ navigate, sessionUser, adminAuthed, onLogout }){
  return (
    <header className="nav-header">
      <div className="nav-inner">
        <div className="brand" onClick={() => navigate('home')}>
          <i className="fa-solid fa-city"></i>
          <span className="brand-text">Smart City</span>
        </div>
        <nav className="nav-links">
          <button className="nav-btn" onClick={() => navigate('home')}>Home</button>
          <button className="nav-btn" onClick={() => navigate('user-portal')}>User Portal</button>
          <button className="nav-btn" onClick={() => navigate('admin-portal')}>Admin</button>
          {!sessionUser && <button className="nav-btn" onClick={() => navigate('user-auth')}>User Login / Register</button>}
          {!adminAuthed && <button className="nav-btn" onClick={() => navigate('admin-auth')}>Admin Login / Register</button>}
          {(sessionUser || adminAuthed) && <button className="nav-btn" onClick={() => { onLogout(); }}>Logout</button>}
        </nav>
      </div>
    </header>
  );
}
