import React, { useState } from 'react';

function getAdmins(){
  try { return JSON.parse(sessionStorage.getItem('sc_admins_v1') || '[]'); } catch { return []; }
}
function saveAdmins(list){ sessionStorage.setItem('sc_admins_v1', JSON.stringify(list)); }

export default function AdminAuth({ onLogin }){
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name:'', username:'', password:'' });

  function register(e){
    e.preventDefault();
    const admins = getAdmins();
    if(admins.find(a=>a.username===form.username)){ alert('Username taken'); return; }
    admins.push({ name: form.name, username: form.username, password: form.password });
    saveAdmins(admins);
    alert('Admin registered. Login now.');
    setMode('login'); setForm({ name:'', username:'', password:'' });
  }

  function login(e){
    e.preventDefault();
    const admins = getAdmins();
    const a = admins.find(x=>x.username===form.username && x.password===form.password);
    if(!a){ alert('Invalid admin credentials'); return; }
    sessionStorage.setItem('sc_session_admin', JSON.stringify({ name: a.name, username: a.username }));
    onLogin({ name: a.name, username: a.username });
  }

  return (
    <div className="page auth-page">
      <h2>{mode==='login' ? 'Admin Login' : 'Admin Registration'}</h2>
      <form className="form" onSubmit={mode==='login' ? login : register}>
        {mode==='register' && <label>Full name<input value={form.name} onChange={e=>setForm({...form, name:e.target.value})} required /></label>}
        <label>Username<input value={form.username} onChange={e=>setForm({...form, username:e.target.value})} required /></label>
        <label>Password<input type="password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} required /></label>
        <div className="form-actions">
          <button className="primary" type="submit">{mode==='login' ? 'Login' : 'Register'}</button>
          <button type="button" onClick={()=>setMode(mode==='login' ? 'register' : 'login')}>{mode==='login' ? 'Register admin' : 'Back to login'}</button>
        </div>
      </form>
    </div>
  );
}
