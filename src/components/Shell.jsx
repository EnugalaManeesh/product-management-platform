import React, { useState } from 'react';
import Topbar from './Topbar';
import Sidebar from './Sidebar';

export default function Shell({ children }){
  const [collapsed, setCollapsed] = useState(false);
  return (
    <div className="app">
      <Topbar collapsed={collapsed} setCollapsed={setCollapsed} />
      <div className="container">
        <Sidebar collapsed={collapsed} />
        <main className="content">
          {children}
        </main>
      </div>
    </div>
  );
}
