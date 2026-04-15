import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Zap, LogIn } from 'lucide-react';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); setErr('');
    try {
      await login(email, password);
      navigate('/dashboard');
    } catch(ex) {
      setErr(ex.response?.data?.error || 'Login failed');
    } finally { setLoading(false); }
  };

  return (
    <div style={{ minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', padding: '40px 24px' }}>
      <div className="glass" style={{ width:'100%', maxWidth:420, padding:'40px' }}>
        <div style={{ textAlign:'center', marginBottom:32 }}>
          <div style={{ width:48,height:48,borderRadius:14,background:'var(--gradient)',display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 16px' }}>
            <Zap size={22} color="white" />
          </div>
          <h1 style={{ fontFamily:'var(--font-display)',fontSize:'1.6rem',fontWeight:700 }}>Welcome back</h1>
          <p style={{ color:'var(--text-secondary)',marginTop:6,fontSize:'0.9rem' }}>Log in to continue your learning journey</p>
        </div>

        {err && <div style={{ background:'rgba(239,68,68,0.1)',border:'1px solid rgba(239,68,68,0.2)',color:'var(--danger)',padding:'12px 16px',borderRadius:8,marginBottom:20,fontSize:'0.9rem' }}>{err}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input className="input" type="email" placeholder="you@email.com" value={email} onChange={e=>setEmail(e.target.value)} required />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input className="input" type="password" placeholder="Your password" value={password} onChange={e=>setPassword(e.target.value)} required />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width:'100%',justifyContent:'center',marginTop:8 }} disabled={loading}>
            {loading ? 'Logging in...' : <><LogIn size={16}/> Log in</>}
          </button>
        </form>

        <p style={{ textAlign:'center',marginTop:24,color:'var(--text-muted)',fontSize:'0.875rem' }}>
          Don't have an account? <Link to="/signup" style={{ color:'var(--accent-light)' }}>Sign up free</Link>
        </p>
      </div>
    </div>
  );
}
