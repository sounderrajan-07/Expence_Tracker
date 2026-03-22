import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import Modal from '../components/Modal';
import { useTransactions } from '../contexts/TransactionContext';
import { Plus, Trash2, ArrowUpRight, ArrowDownRight, Search } from 'lucide-react';

const Transactions = () => {
  const { transactions, fetchTransactions, addTransaction, deleteTransaction, loading: txLoading } = useTransactions();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  
  // Form State
  const [formData, setFormData] = useState({ title: '', amount: '', type: 'expense', category: '', date: new Date().toISOString().split('T')[0], description: '' });
  const [formLoading, setFormLoading] = useState(false);
  const [formError, setFormError] = useState('');

  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  const handleAddTransaction = async (e) => {
    e.preventDefault();
    setFormError('');
    setFormLoading(true);
    
    const payload = { ...formData, amount: Number(formData.amount) };
    const res = await addTransaction(payload);
    
    if (res.success) {
      setIsModalOpen(false);
      setFormData({ title: '', amount: '', type: 'expense', category: '', date: new Date().toISOString().split('T')[0], description: '' });
    } else {
      setFormError(res.error);
    }
    setFormLoading(false);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      await deleteTransaction(id);
    }
  };

  const filteredTransactions = transactions.filter(t => {
    const matchesSearch = t.title.toLowerCase().includes(searchTerm.toLowerCase()) || t.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || t.type === filterType;
    return matchesSearch && matchesType;
  });

  return (
    <Layout>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>Transactions</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Manage and track your income and expenses.</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)} icon={Plus}>Add Transaction</Button>
      </div>

      <Card className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
        {/* Filters */}
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: '250px', position: 'relative' }}>
            <div style={{ position: 'absolute', top: '12px', left: '12px', color: 'var(--text-secondary)' }}>
              <Search size={18} />
            </div>
            <input 
              type="text" 
              placeholder="Search by title or category..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="form-input"
              style={{ paddingLeft: '2.5rem' }}
            />
          </div>
          <div style={{ display: 'flex', background: 'var(--bg-secondary)', borderRadius: '0.5rem', padding: '0.25rem', border: '1px solid var(--border-color)' }}>
            <button className={`btn-ghost`} style={{ padding: '0.5rem 1rem', borderRadius: '0.25rem', border: 'none', cursor: 'pointer', background: filterType === 'all' ? 'var(--primary)' : 'transparent', color: filterType === 'all' ? 'white' : 'var(--text-secondary)' }} onClick={() => setFilterType('all')}>All</button>
            <button className={`btn-ghost`} style={{ padding: '0.5rem 1rem', borderRadius: '0.25rem', border: 'none', cursor: 'pointer', background: filterType === 'income' ? 'var(--success)' : 'transparent', color: filterType === 'income' ? 'white' : 'var(--text-secondary)' }} onClick={() => setFilterType('income')}>Income</button>
            <button className={`btn-ghost`} style={{ padding: '0.5rem 1rem', borderRadius: '0.25rem', border: 'none', cursor: 'pointer', background: filterType === 'expense' ? 'var(--danger)' : 'transparent', color: filterType === 'expense' ? 'white' : 'var(--text-secondary)' }} onClick={() => setFilterType('expense')}>Expense</button>
          </div>
        </div>

        {/* Transactions list */}
        {txLoading ? (
           <div style={{ display: 'flex', justifyContent: 'center', padding: '3rem' }}>
              <div className="spinner" style={{ borderColor: 'var(--primary)', borderTopColor: 'transparent' }}></div>
           </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            {filteredTransactions.length > 0 ? (
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border-color)', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                    <th style={{ padding: '1rem', fontWeight: 500 }}>Transaction</th>
                    <th style={{ padding: '1rem', fontWeight: 500 }}>Category</th>
                    <th style={{ padding: '1rem', fontWeight: 500 }}>Date</th>
                    <th style={{ padding: '1rem', fontWeight: 500, textAlign: 'right' }}>Amount</th>
                    <th style={{ padding: '1rem', fontWeight: 500, textAlign: 'center', width: '60px' }}>Type</th>
                    <th style={{ padding: '1rem', fontWeight: 500, textAlign: 'right', width: '80px' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredTransactions.map(t => (
                    <tr key={t._id} style={{ borderBottom: '1px solid var(--border-color)', transition: 'background 0.2s', '&:hover': { background: 'rgba(255,255,255,0.02)' } }}>
                      <td style={{ padding: '1rem' }}>
                        <p style={{ fontWeight: 500, margin: 0, color: 'var(--text-primary)' }}>{t.title}</p>
                        {t.description && <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', margin: '0.25rem 0 0 0' }}>{t.description}</p>}
                      </td>
                      <td style={{ padding: '1rem', color: 'var(--text-secondary)' }}>
                        <span style={{ padding: '0.25rem 0.5rem', background: 'rgba(255,255,255,0.05)', borderRadius: '0.25rem', fontSize: '0.75rem' }}>{t.category}</span>
                      </td>
                      <td style={{ padding: '1rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>{new Date(t.date).toLocaleDateString()}</td>
                      <td style={{ padding: '1rem', textAlign: 'right', fontWeight: 600, color: t.type === 'income' ? 'var(--success)' : 'var(--text-primary)' }}>
                        {t.type === 'income' ? '+' : '-'}${t.amount.toFixed(2)}
                      </td>
                      <td style={{ padding: '1rem', textAlign: 'center' }}>
                        <div style={{ display: 'inline-flex', padding: '0.25rem', borderRadius: '50%', background: t.type === 'income' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)', color: t.type === 'income' ? 'var(--success)' : 'var(--danger)' }}>
                           {t.type === 'income' ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                        </div>
                      </td>
                      <td style={{ padding: '1rem', textAlign: 'right' }}>
                        <button onClick={() => handleDelete(t._id)} style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', padding: '0.5rem', borderRadius: '0.25rem', transition: 'all 0.2s' }} onMouseOver={e => e.currentTarget.style.color = 'var(--danger)'} onMouseOut={e => e.currentTarget.style.color = 'var(--text-secondary)'}>
                          <Trash2 size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>
                No transactions found.
              </div>
            )}
          </div>
        )}
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add Transaction">
        <form onSubmit={handleAddTransaction}>
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.25rem' }}>
            <div style={{ flex: 1, padding: '0.75rem', borderRadius: '0.5rem', border: `1px solid ${formData.type === 'expense' ? 'var(--danger)' : 'var(--border-color)'}`, background: formData.type === 'expense' ? 'rgba(239, 68, 68, 0.05)' : 'transparent', cursor: 'pointer', textAlign: 'center', transition: 'all 0.2s' }} onClick={() => setFormData({...formData, type: 'expense'})}>
              <ArrowDownRight size={20} color={formData.type === 'expense' ? 'var(--danger)' : 'var(--text-secondary)'} style={{ marginBottom: '0.25rem' }} />
              <div style={{ fontWeight: 500, color: formData.type === 'expense' ? 'var(--danger)' : 'var(--text-secondary)' }}>Expense</div>
            </div>
            <div style={{ flex: 1, padding: '0.75rem', borderRadius: '0.5rem', border: `1px solid ${formData.type === 'income' ? 'var(--success)' : 'var(--border-color)'}`, background: formData.type === 'income' ? 'rgba(16, 185, 129, 0.05)' : 'transparent', cursor: 'pointer', textAlign: 'center', transition: 'all 0.2s' }} onClick={() => setFormData({...formData, type: 'income'})}>
              <ArrowUpRight size={20} color={formData.type === 'income' ? 'var(--success)' : 'var(--text-secondary)'} style={{ marginBottom: '0.25rem' }} />
              <div style={{ fontWeight: 500, color: formData.type === 'income' ? 'var(--success)' : 'var(--text-secondary)' }}>Income</div>
            </div>
          </div>

          <Input label="Title" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} placeholder="e.g. Groceries" required />
          
          <div style={{ display: 'flex', gap: '1rem' }}>
            <div style={{ flex: 1 }}>
              <Input label="Amount" type="number" value={formData.amount} onChange={e => setFormData({...formData, amount: e.target.value})} placeholder="0.00" required />
            </div>
            <div style={{ flex: 1 }}>
              <Input label="Date" type="date" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} required />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Category *</label>
            <select 
              className="form-input" 
              value={formData.category} 
              onChange={e => setFormData({...formData, category: e.target.value})}
              required
              style={{ appearance: 'none' }}
            >
              <option value="" disabled>Select Category</option>
              {formData.type === 'expense' ? (
                <>
                  <option value="Food & Dining">Food & Dining</option>
                  <option value="Transportation">Transportation</option>
                  <option value="Housing">Housing</option>
                  <option value="Entertainment">Entertainment</option>
                  <option value="Healthcare">Healthcare</option>
                  <option value="Shopping">Shopping</option>
                  <option value="Other">Other</option>
                </>
              ) : (
                <>
                  <option value="Salary">Salary</option>
                  <option value="Freelance">Freelance</option>
                  <option value="Investments">Investments</option>
                  <option value="Gift">Gift</option>
                  <option value="Other">Other</option>
                </>
              )}
            </select>
          </div>

          <Input label="Description (Optional)" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} placeholder="Add notes..." />

          {formError && <div style={{ color: 'var(--danger)', fontSize: '0.875rem', marginBottom: '1rem' }}>{formError}</div>}
          
          <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
            <Button variant="ghost" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button type="submit" disabled={formLoading}>
              {formLoading ? 'Saving...' : 'Save Transaction'}
            </Button>
          </div>
        </form>
      </Modal>
    </Layout>
  );
};

export default Transactions;
