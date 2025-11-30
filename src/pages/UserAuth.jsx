import React, { useState } from 'react';

function getUsers(){
  try { return JSON.parse(sessionStorage.getItem('sc_users_v1') || '[]'); } catch { return []; }
}
function saveUsers(users){ sessionStorage.setItem('sc_users_v1', JSON.stringify(users)); }

export default function UserAuth({ onLogin }){
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name:'', email:'', password:'' });

  function register(e){
    e.preventDefault();
    const users = getUsers();
    if(users.find(u=>u.email===form.email)){ alert('Email already registered'); return; }
    users.push({ name: form.name, email: form.email, password: form.password });
    saveUsers(users);
    alert('Registered. Please login.');
    setMode('login'); setForm({ name:'', email:'', password:'' });
  }

  function login(e){
    e.preventDefault();
    const users = getUsers();
    const u = users.find(u=>u.email===form.email && u.password===form.password);
    if(!u){ alert('Invalid credentials'); return; }
    sessionStorage.setItem('sc_session_user', JSON.stringify({ name: u.name, email: u.email }));
    onLogin({ name: u.name, email: u.email });
  }

  return (
    <div className="page auth-page">
      <h2>{mode==='login' ? 'User Login' : 'User Registration'}</h2>
      <form className="form" onSubmit={mode==='login' ? login : register}>
        {mode==='register' && <label>Name<input value={form.name} onChange={e=>setForm({...form, name:e.target.value})} required /></label>}
        <label>Email<input type="email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} required /></label>
        <label>Password<input type="password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} required /></label>
        <div className="form-actions">
          <button className="primary" type="submit">{mode==='login' ? 'Login' : 'Register'}</button>
          <button type="button" onClick={()=>setMode(mode==='login' ? 'register' : 'login')}>{mode==='login' ? 'Create account' : 'Have an account? Login'}</button>
        </div>
      </form>
    </div>
  );
}
