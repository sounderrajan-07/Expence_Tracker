import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, ReceiptText, Wallet } from 'lucide-react';

const Sidebar = () => {
  const navStyle = ({ isActive }) => ({
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    padding: '0.875rem 1rem',
    borderRadius: '0.5rem',
    textDecoration: 'none',
    color: isActive ? 'white' : 'var(--text-secondary)',
    background: isActive ? 'linear-gradient(135deg, var(--primary), var(--secondary))' : 'transparent',
    transition: 'all 0.2s ease',
    fontWeight: 500,
    marginBottom: '0.5rem',
    boxShadow: isActive ? '0 4px 14px 0 rgba(59, 130, 246, 0.2)' : 'none'
  });

  return (
    <aside className="glass" style={{ width: '260px', margin: '1rem 0 1rem 1rem', padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '3rem', justifyContent: 'center' }}>
        <div style={{ padding: '0.5rem', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '0.5rem' }}>
          <Wallet size={28} color="var(--primary)" />
        </div>
        <h2 className="gradient-text" style={{ margin: 0, fontSize: '1.5rem', letterSpacing: '-0.5px' }}>SmartTrack</h2>
      </div>
      
      <nav style={{ flex: 1 }}>
        <p style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '1rem', marginLeft: '0.5rem' }}>Menu</p>
        <NavLink to="/" end style={navStyle}>
          <LayoutDashboard size={20} />
          Dashboard
        </NavLink>
        <NavLink to="/transactions" style={navStyle}>
          <ReceiptText size={20} />
          Transactions
        </NavLink>
      </nav>
      
      <div style={{ marginTop: 'auto', textAlign: 'center', padding: '1rem', background: 'var(--bg-secondary)', borderRadius: '0.75rem', border: '1px solid var(--border-color)' }}>
        <p style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>Pro Plan</p>
        <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>Unlock advanced features</p>
        <button className="btn btn-primary" style={{ width: '100%', padding: '0.5rem', fontSize: '0.75rem' }}>Upgrade Now</button>
      </div>
    </aside>
  );
};

export default Sidebar;
