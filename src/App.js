import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home.jsx';
import UserPortal from './pages/UserPortal.jsx';
import AdminPortal from './pages/AdminPortal.jsx';
import UserAuth from './pages/UserAuth.jsx';
import AdminAuth from './pages/AdminAuth.jsx';

export default function App(){
  const [route, setRoute] = useState('home');
  const [sessionUser, setSessionUser] = useState(() => {
    try {
      const s = sessionStorage.getItem('sc_session_user');
      return s ? JSON.parse(s) : null;
    } catch { return null; }
  });
  const [adminAuthed, setAdminAuthed] = useState(() => {
    try {
      const s = sessionStorage.getItem('sc_session_admin');
      return s ? JSON.parse(s) : null;
    } catch { return null; }
  });

  useEffect(()=> {
    if(sessionUser) sessionStorage.setItem('sc_session_user', JSON.stringify(sessionUser));
    else sessionStorage.removeItem('sc_session_user');
  }, [sessionUser]);

  useEffect(()=> {
    if(adminAuthed) sessionStorage.setItem('sc_session_admin', JSON.stringify(adminAuthed));
    else sessionStorage.removeItem('sc_session_admin');
  }, [adminAuthed]);

  function navigate(to){
    setRoute(to);
  }

  return (
    <div className="app-root">
      <Navbar navigate={navigate} sessionUser={sessionUser} adminAuthed={adminAuthed} onLogout={()=>{ setSessionUser(null); setAdminAuthed(null); navigate('home'); }} />
      <main className="main-container">
        {route === 'home' && <Home navigate={navigate} />}
        {route === 'user-auth' && <UserAuth onLogin={(u)=>{ setSessionUser(u); navigate('user-portal'); }} />}
        {route === 'admin-auth' && <AdminAuth onLogin={(a)=>{ setAdminAuthed(a); navigate('admin-portal'); }} />}
        {route === 'user-portal' && <UserPortal user={sessionUser} />}
        {route === 'admin-portal' && adminAuthed && <AdminPortal admin={adminAuthed} />}
      </main>
      <Footer />
    </div>
  );
}
