import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function Sidebar({ collapsed }) {
  const { user } = useAuth();
  const role = user?.role || 'Guest';
  const menu = [
    { to: '/', label: 'Products', roles: ['Manager','Store Keeper'] },
    { to: '/manager', label: 'Dashboard', roles: ['Manager'] }
  ];
  return (
    <aside className={collapsed ? 'sidebar collapsed' : 'sidebar'}>
      <div style={{marginBottom:12}}>
        {collapsed ? <div style={{fontWeight:700,color:'var(--accent)'}}>S</div> : <div style={{fontWeight:700,color:'var(--accent)'}}>Slooze</div>}
      </div>

      {menu.filter(i => i.roles.includes(role)).map(i=>(
        <Link key={i.to} to={i.to} className="nav-item">{i.label}</Link>
      ))}

      <div style={{marginTop:20}} className="small">Role: {role}</div>
    </aside>
  );
}
