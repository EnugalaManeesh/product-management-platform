import React from 'react';
import RoleMenu from './RoleMenu';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { useNavigate } from 'react-router-dom';

export default function Header(){
  const { user, logout } = useAuth();
  const { theme, toggle } = useTheme();
  const nav = useNavigate();

  const handleLogout = () => {
    logout();
    nav('/login');
  };

  return (
    <header className="topbar">
      <div style={{display:'flex',alignItems:'center',gap:12}}>
        <div className="brand">Slooze</div>
        <RoleMenu />
      </div>

      <div className="top-actions">
        <button className="btn" onClick={toggle}>{theme === 'light' ? 'Dark mode' : 'Light mode'}</button>
        {user ? <>
          <div className="small">{user.name} ({user.role})</div>
          <button className="btn" onClick={handleLogout}>Logout</button>
        </> : <button className="btn" onClick={()=>nav('/login')}>Login</button>}
      </div>
    </header>
  );
}
