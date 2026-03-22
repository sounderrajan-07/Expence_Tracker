import React, { createContext, useState, useContext, useCallback } from 'react';
import api from '../services/api';

const TransactionContext = createContext();

export const useTransactions = () => useContext(TransactionContext);

export const TransactionProvider = ({ children }) => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState({ totalIncome: 0, totalExpense: 0, balance: 0 });

  const calculateSummary = useCallback((items) => {
    const income = items.filter(t => t.type === 'income').reduce((acc, curr) => acc + curr.amount, 0);
    const expense = items.filter(t => t.type === 'expense').reduce((acc, curr) => acc + curr.amount, 0);
    setSummary({
      totalIncome: income,
      totalExpense: expense,
      balance: income - expense
    });
  }, []);

  const fetchTransactions = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get('/transactions');
      let data = res.data.data || res.data;
      
      // Map backend populated relations to simple frontend structure
      data = data.map(t => ({
        ...t,
        category: t.categoryId?.name || t.category || 'Uncategorized',
        description: t.notes || t.description
      }));

      setTransactions(data);
      calculateSummary(data);
    } catch (error) {
      console.error('Error fetching transactions', error);
    } finally {
      setLoading(false);
    }
  }, [calculateSummary]);

  const addTransaction = async (transaction) => {
    try {
      // 1. Get or create a default account
      let accountRes = await api.get('/accounts').catch(() => ({ data: [] }));
      let accountlist = accountRes.data.data || accountRes.data;
      let account = accountlist.length > 0 ? accountlist[0] : null;
      
      if (!account) {
        const newAccRes = await api.post('/accounts', { name: 'Main Wallet', type: 'Wallet', balance: 0 });
        account = newAccRes.data.data || newAccRes.data;
      }

      // 2. Get or create the category
      let catRes = await api.get('/categories').catch(() => ({ data: [] }));
      let categories = catRes.data.data || catRes.data;
      let category = categories.find(c => c.name === transaction.category);
      
      if (!category) {
        const newCatRes = await api.post('/categories', { name: transaction.category, type: transaction.type, color: transaction.type === 'income' ? '#10b981' : '#ef4444', icon: 'tag' });
        category = newCatRes.data.data || newCatRes.data;
      }

      // 3. Submit transaction
      const payload = {
        title: transaction.title,
        amount: transaction.amount,
        type: transaction.type,
        date: transaction.date,
        notes: transaction.description,
        accountId: account._id,
        categoryId: category._id
      };

      const res = await api.post('/transactions', payload);
      const newTx = res.data.data || res.data;
      
      const formattedTx = {
        ...newTx,
        category: category.name,
        description: newTx.notes
      };

      setTransactions(prev => {
        const updated = [formattedTx, ...prev];
        calculateSummary(updated);
        return updated;
      });
      return { success: true };
    } catch (error) {
      console.error('Transaction creation error:', error.response?.data || error.message);
      return { success: false, error: error.response?.data?.message || error.response?.data?.error || 'Failed to add transaction' };
    }
  };

  const deleteTransaction = async (id) => {
    try {
      await api.delete(`/transactions/${id}`);
      setTransactions(prev => {
        const updated = prev.filter(t => t._id !== id);
        calculateSummary(updated);
        return updated;
      });
      return { success: true };
    } catch (error) {
      return { success: false, error: 'Failed to delete transaction' };
    }
  };

  return (
    <TransactionContext.Provider value={{ transactions, summary, loading, fetchTransactions, addTransaction, deleteTransaction }}>
      {children}
    </TransactionContext.Provider>
  );
};
