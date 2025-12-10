import React, { useState, useEffect } from 'react';

export default function ProductForm({ initial, onClose, onAdd, onUpdate }) {
  const [form, setForm] = useState({ name:'', sku:'', qty:0, unit:'kg' });

  useEffect(()=> { if(initial) setForm(initial); }, [initial]);

  const submit = (e) => {
    e.preventDefault();
    if(initial) onUpdate(initial.id, form);
    else onAdd(form);
  };

  return (
    <form onSubmit={submit} className="form card" style={{minWidth:360}}>
      <h3>{initial ? 'Edit' : 'Add'} Product</h3>
      <div style={{display:'grid',gap:8}}>
        <input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Name" required />
        <input value={form.sku} onChange={e=>setForm({...form,sku:e.target.value})} placeholder="SKU" required />
        <input type="number" value={form.qty} onChange={e=>setForm({...form,qty: Number(e.target.value)})} placeholder="Quantity" required />
        <select value={form.unit} onChange={e=>setForm({...form,unit:e.target.value})}>
          <option value="kg">kg</option>
          <option value="pcs">pcs</option>
        </select>
        <div style={{display:'flex',gap:8,justifyContent:'flex-end',marginTop:8}}>
          <button type="button" className="btn" onClick={onClose}>Cancel</button>
          <button type="submit" className="btn btn-primary">{initial ? 'Save' : 'Add'}</button>
        </div>
      </div>
    </form>
  );
}
