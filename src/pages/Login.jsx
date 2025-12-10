import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function Login(){
  const [email,setEmail] = useState('');
  const [pass,setPass] = useState('');
  const [err,setErr] = useState('');
  const { login } = useAuth();
  const nav = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if(!email || !pass){ setErr('Fill both fields'); return; }
    try{
      await login(email, pass);
      nav('/', { replace:true });
    } catch(err){
      setErr('Invalid credentials');
    }
  };

  return (
    <div style={{maxWidth:420, margin:'40px auto'}}>
      <div className="card">
        <h2>Login</h2>
        <form onSubmit={handleSubmit} style={{display:'grid',gap:8}}>
          <input placeholder="email" value={email} onChange={e => setEmail(e.target.value)} />
          <input placeholder="password" type="password" value={pass} onChange={e => setPass(e.target.value)} />
          <div style={{display:'flex',gap:8,justifyContent:'space-between',alignItems:'center'}}>
            <button className="btn btn-primary" type="submit">Sign in</button>
            <div className="small">Try: manager@slooze.xyz / pass123</div>
          </div>
          {err && <p style={{color:'crimson'}}>{err}</p>}
        </form>
      </div>
    </div>
  );
}
