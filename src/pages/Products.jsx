import React, { useEffect, useState } from 'react';
import { getProducts, addProduct, updateProduct } from '../api/api';
import ProductForm from './ProductForm';
import { useAuth } from '../contexts/AuthContext';

export default function Products(){
  const [items,setItems] = useState([]);
  const [loading,setLoading]=useState(true);
  const [editing, setEditing] = useState(null);
  const [openForm, setOpenForm] = useState(false);
  const { user } = useAuth();
  const [q,setQ] = useState('');

  useEffect(()=>{ fetchData(); },[]);
  const fetchData = async()=>{ setLoading(true); const res = await getProducts(); setItems(res.data); setLoading(false); };

  const onAdd = async (p) => { await addProduct(p); await fetchData(); setOpenForm(false); };
  const onUpdate = async (id,p) => { await updateProduct(id,p); await fetchData(); setEditing(null); setOpenForm(false); };

  const filtered = items.filter(it => it.name.toLowerCase().includes(q.toLowerCase()) || it.sku.toLowerCase().includes(q.toLowerCase()));

  return (
    <div>
      <div className="header-row">
        <h1 className="h1">Products</h1>
        <div style={{display:'flex',gap:12,alignItems:'center'}}>
          <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search by name or SKU" style={{padding:8,borderRadius:8,border:'1px solid #e6eef8'}} />
          <button className="btn btn-primary" onClick={()=>{ setEditing(null); setOpenForm(true); }}>Add Product</button>
        </div>
      </div>

      <div className="grid">
        {filtered.map(it => (
          <div key={it.id} className="product-card">
            <div>
              <h3 style={{margin:0}}>{it.name}</h3>
              <div className="small">SKU: <span className="kv">{it.sku}</span></div>
            </div>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginTop:12}}>
              <div><span className="small">Qty:</span> <strong>{it.qty} {it.unit}</strong></div>
              <div style={{display:'flex',gap:8}}>
                <button className="btn" onClick={()=>{ setEditing(it); setOpenForm(true); }}>Edit</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {openForm && <div className="modal-overlay" onClick={()=>setOpenForm(false)}>
        <div onClick={e=>e.stopPropagation()}><ProductForm initial={editing} onClose={()=>setOpenForm(false)} onAdd={onAdd} onUpdate={onUpdate} /></div>
      </div>}
    </div>
  );
}
