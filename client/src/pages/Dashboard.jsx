import React, { useEffect } from 'react';
import Layout from '../components/Layout';
import Card from '../components/Card';
import { useTransactions } from '../contexts/TransactionContext';
import { useAuth } from '../contexts/AuthContext';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';
import { ArrowUpRight, ArrowDownRight, DollarSign } from 'lucide-react';

const COLORS = ['#10b981', '#3b82f6', '#8b5cf6', '#f59e0b', '#ec4899', '#6366f1'];

const Dashboard = () => {
  const { user } = useAuth();
  const { transactions, summary, fetchTransactions, loading } = useTransactions();

  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  const recentTransactions = transactions.slice(0, 5);
  
  // Prepare chart data
  const expensesByCategory = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, curr) => {
      const existing = acc.find(item => item.name === curr.category);
      if (existing) existing.value += curr.amount;
      else acc.push({ name: curr.category, value: curr.amount });
      return acc;
    }, []);

  const barData = [
    { name: 'Income', amount: summary.totalIncome, fill: 'var(--success)' },
    { name: 'Expense', amount: summary.totalExpense, fill: 'var(--danger)' }
  ];

  return (
    <Layout>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>Dashboard</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Welcome back, <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{user?.name?.split(' ')[0] || 'User'}</span>! Here's your financial overview.</p>
      </div>

      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '3rem' }}>
          <div className="spinner" style={{ borderColor: 'var(--primary)', borderTopColor: 'transparent', width: '40px', height: '40px' }}></div>
        </div>
      ) : (
        <>
          {/* Summary Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
            <Card className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ padding: '1.25rem', background: 'rgba(59, 130, 246, 0.15)', borderRadius: '1rem', border: '1px solid rgba(59, 130, 246, 0.2)' }}>
                  <DollarSign size={28} color="var(--primary)" />
                </div>
                <div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.25rem' }}>Total Balance</p>
                  <h2 style={{ fontSize: '2rem', margin: 0, fontWeight: 700 }}>${summary.balance.toFixed(2)}</h2>
                </div>
              </div>
            </Card>

            <Card className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ padding: '1.25rem', background: 'rgba(16, 185, 129, 0.15)', borderRadius: '1rem', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
                  <ArrowUpRight size={28} color="var(--success)" />
                </div>
                <div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.25rem' }}>Total Income</p>
                  <h2 style={{ fontSize: '2rem', margin: 0, fontWeight: 700 }}>${summary.totalIncome.toFixed(2)}</h2>
                </div>
              </div>
            </Card>

            <Card className="animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ padding: '1.25rem', background: 'rgba(239, 68, 68, 0.15)', borderRadius: '1rem', border: '1px solid rgba(239, 68, 68, 0.2)' }}>
                  <ArrowDownRight size={28} color="var(--danger)" />
                </div>
                <div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.25rem' }}>Total Expense</p>
                  <h2 style={{ fontSize: '2rem', margin: 0, fontWeight: 700 }}>${summary.totalExpense.toFixed(2)}</h2>
                </div>
              </div>
            </Card>
          </div>

          {/* Charts Row */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
            <Card title="Cash Flow Overview" className="animate-fade-in" style={{ animationDelay: '0.4s', height: '350px' }}>
              <ResponsiveContainer width="100%" height="100%" style={{ paddingBottom: '20px' }}>
                <BarChart data={barData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                  <XAxis dataKey="name" stroke="var(--text-secondary)" tick={{ fill: 'var(--text-secondary)' }} axisLine={false} tickLine={false} />
                  <YAxis stroke="var(--text-secondary)" tick={{ fill: 'var(--text-secondary)' }} axisLine={false} tickLine={false} tickFormatter={(value) => `$${value}`} />
                  <Tooltip cursor={{ fill: 'rgba(255,255,255,0.05)' }} contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '0.5rem', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.3)' }} itemStyle={{ color: 'var(--text-primary)' }} />
                  <Bar dataKey="amount" radius={[6, 6, 0, 0]} maxBarSize={60} />
                </BarChart>
              </ResponsiveContainer>
            </Card>

            <Card title="Expenses by Category" className="animate-fade-in" style={{ animationDelay: '0.5s', height: '350px' }}>
              {expensesByCategory.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%" style={{ paddingBottom: '20px' }}>
                  <PieChart>
                    <Pie data={expensesByCategory} cx="50%" cy="50%" innerRadius={70} outerRadius={100} paddingAngle={5} dataKey="value" stroke="none">
                      {expensesByCategory.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '0.5rem', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.3)' }} itemStyle={{ color: 'var(--text-primary)' }} formatter={(value) => `$${value}`} />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--text-secondary)', flexDirection: 'column', gap: '1rem' }}>
                  <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '50%' }}>
                    <DollarSign size={32} opacity={0.5} />
                  </div>
                  <p>No expense data available</p>
                </div>
              )}
            </Card>
          </div>

          <Card title="Recent Transactions" className="animate-fade-in" style={{ animationDelay: '0.6s' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {recentTransactions.map((t, i) => (
                <div key={t._id} className="glass" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', borderRadius: '0.75rem', border: '1px solid rgba(255,255,255,0.05)', background: 'rgba(255,255,255,0.02)', cursor: 'default', transition: 'transform 0.2s', '&:hover': { transform: 'scale(1.01)' } }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                    <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: t.type === 'income' ? 'linear-gradient(135deg, rgba(16, 185, 129, 0.2), rgba(16, 185, 129, 0.05))' : 'linear-gradient(135deg, rgba(239, 68, 68, 0.2), rgba(239, 68, 68, 0.05))', border: `1px solid ${t.type === 'income' ? 'rgba(16, 185, 129, 0.3)' : 'rgba(239, 68, 68, 0.3)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: t.type === 'income' ? 'var(--success)' : 'var(--danger)' }}>
                      {t.type === 'income' ? <ArrowUpRight size={22} /> : <ArrowDownRight size={22} />}
                    </div>
                    <div>
                      <p style={{ fontWeight: 600, margin: 0, color: 'var(--text-primary)', fontSize: '1rem' }}>{t.title}</p>
                      <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0, marginTop: '0.25rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                        <span>{new Date(t.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric'})}</span> 
                        <span style={{ display: 'inline-block', width: '4px', height: '4px', borderRadius: '50%', background: 'var(--text-secondary)' }}></span> 
                        <span>{t.category}</span>
                      </p>
                    </div>
                  </div>
                  <div style={{ fontWeight: 700, fontSize: '1.1rem', color: t.type === 'income' ? 'var(--success)' : 'var(--text-primary)' }}>
                    {t.type === 'income' ? '+' : '-'}${t.amount.toFixed(2)}
                  </div>
                </div>
              ))}
              {recentTransactions.length === 0 && (
                <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)' }}>
                  You don't have any transactions yet.
                </div>
              )}
            </div>
          </Card>
        </>
      )}
    </Layout>
  );
};

export default Dashboard;
