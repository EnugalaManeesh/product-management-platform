import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { useNavigate } from 'react-router-dom';

export default function Topbar({ collapsed, setCollapsed }){
  const { user, logout } = useAuth();
  const { theme, toggle } = useTheme();
  const nav = useNavigate();

  return (
    <div className="topbar">
      <div style={{display:'flex',alignItems:'center',gap:12}}>
        <button className="btn" onClick={()=>setCollapsed(c=>!c)}>{collapsed ? '☰' : '☰'}</button>
        <div className="brand">Slooze</div>
      </div>

      <div className="top-actions">
        <button className="btn" onClick={toggle}>{theme==='light' ? 'Dark mode' : 'Light mode'}</button>
        {user ? <>
          <div className="small">{user.name} ({user.role})</div>
          <button className="btn" onClick={()=>{ logout(); nav('/login'); }}>Logout</button>
        </> : <button className="btn" onClick={()=>nav('/login')}>Login</button>}
      </div>
    </div>
  );
}
