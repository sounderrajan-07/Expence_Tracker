import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import Input from '../components/Input';
import Button from '../components/Button';
import Card from '../components/Card';
import { UserPlus } from 'lucide-react';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { register, loading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const res = await register(name, email, password);
    if (res.success) {
      navigate('/dashboard');
    } else {
      setError(res.error);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-color)', position: 'relative', overflow: 'hidden' }}>
      {/* Background decoration */}
      <div style={{ position: 'absolute', top: '10%', right: '-10%', width: '40%', height: '40%', background: 'radial-gradient(circle, rgba(59,130,246,0.15) 0%, rgba(15,23,42,0) 70%)', filter: 'blur(40px)', zIndex: 0 }}></div>
      <div style={{ position: 'absolute', bottom: '-10%', left: '-10%', width: '40%', height: '40%', background: 'radial-gradient(circle, rgba(139,92,246,0.15) 0%, rgba(15,23,42,0) 70%)', filter: 'blur(40px)', zIndex: 0 }}></div>

      <div style={{ width: '100%', maxWidth: '420px', padding: '1rem', zIndex: 1 }} className="animate-fade-in">
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <h1 className="gradient-text" style={{ fontSize: '2.5rem', marginBottom: '0.5rem', letterSpacing: '-1px' }}>Create Account</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Join SmartTrack today</p>
        </div>

        <Card>
          <form onSubmit={handleSubmit}>
            <Input 
              label="Full Name" 
              type="text" 
              value={name} 
              onChange={e => setName(e.target.value)} 
              placeholder="John Doe"
              required 
            />
            <Input 
              label="Email Address" 
              type="email" 
              value={email} 
              onChange={e => setEmail(e.target.value)} 
              placeholder="you@example.com"
              required 
            />
            <Input 
              label="Password" 
              type="password" 
              value={password} 
              onChange={e => setPassword(e.target.value)} 
              placeholder="••••••••"
              required 
            />
            
            {error && <div style={{ color: 'var(--danger)', fontSize: '0.875rem', marginBottom: '1.25rem', background: 'rgba(239, 68, 68, 0.1)', borderLeft: '3px solid var(--danger)', padding: '0.75rem', borderRadius: '0.25rem 0.5rem 0.5rem 0.25rem' }}>{error}</div>}
            
            <div style={{ marginTop: '1.5rem' }}>
              <Button type="submit" fullWidth disabled={loading} icon={loading ? null : UserPlus}>
                {loading ? <div className="spinner"></div> : 'Create Account'}
              </Button>
            </div>
          </form>

          <p style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
            Already have an account? <Link to="/login" style={{ color: 'var(--primary)', textDecoration: 'none', fontWeight: 500 }}>Sign in</Link>
          </p>
        </Card>
      </div>
    </div>
  );
};

export default Register;
