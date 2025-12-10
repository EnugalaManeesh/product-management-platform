import React, { useEffect, useState } from 'react';
import { getProducts } from '../api/api';

export default function Dashboard(){
  const [items,setItems]=useState([]);
  useEffect(()=>{ getProducts().then(r=>setItems(r.data)); },[]);
  const totalQty = items.reduce((s,i) => s + (i.qty || 0), 0);
  const lowStock = items.filter(i => i.qty < 400);
  return (
    <div>
      <div className="header-row">
        <h1 className="h1">Manager Dashboard</h1>
      </div>

      <div className="card-row">
        <div className="card">
          <div className="small">Total SKUs</div>
          <h2>{items.length}</h2>
        </div>
        <div className="card">
          <div className="small">Total Quantity</div>
          <h2>{totalQty}</h2>
        </div>
        <div className="card">
          <div className="small">Low Stock Items</div>
          <h2>{lowStock.length}</h2>
        </div>
      </div>

      <div style={{marginTop:18}}>
        <h3>Low-stock Items</h3>
        <div className="grid" style={{marginTop:12}}>
          {lowStock.length===0 ? <div className="card">No low-stock items</div> : lowStock.map(x=>(
            <div key={x.id} className="card">{x.name} — {x.qty} {x.unit}</div>
          ))}
        </div>
      </div>
    </div>
  );
}
