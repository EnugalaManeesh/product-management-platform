import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function RoleMenu(){
  const { user } = useAuth();
  const role = user?.role || 'Guest';

  const menu = [
    { to: '/', label: 'Products', roles: ['Manager','Store Keeper'] },
    { to: '/manager', label: 'Dashboard', roles: ['Manager'] }
  ];

  return (
    <nav style={{display:'flex',gap:12,alignItems:'center'}}>
      {menu.filter(i => i.roles.includes(role)).map(item => (
        <Link key={item.to} to={item.to} style={{textDecoration:'none',color:'inherit'}}>{item.label}</Link>
      ))}
    </nav>
  );
}
