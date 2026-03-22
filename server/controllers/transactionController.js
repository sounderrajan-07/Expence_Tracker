import asyncHandler from 'express-async-handler';
import Transaction from '../models/Transaction.js';
import Account from '../models/Account.js';

const getTransactions = asyncHandler(async (req, res) => {
  const transactions = await Transaction.find({ userId: req.user._id })
    .populate('categoryId', 'name icon color')
    .populate('accountId', 'name')
    .sort({ date: -1 });

  res.status(200).json(transactions);
});

const addTransaction = asyncHandler(async (req, res) => {
  const { title, amount, type, categoryId, accountId, date, notes } = req.body;

  if (!title || !amount || !type || !categoryId || !accountId) {
    res.status(400);
    throw new Error('Please add all required fields');
  }

  const transaction = await Transaction.create({
    userId: req.user._id,
    title,
    amount,
    type,
    categoryId,
    accountId,
    date: date || Date.now(),
    notes,
  });
  
  const account = await Account.findById(accountId);
  if (account && account.userId.toString() === req.user._id.toString()) {
    if (type === 'income') {
      account.balance += amount;
    } else {
      account.balance -= amount;
    }
    await account.save();
  }

  res.status(201).json(transaction);
});

const updateTransaction = asyncHandler(async (req, res) => {
  const transaction = await Transaction.findById(req.params.id);

  if (!transaction) {
    res.status(404);
    throw new Error('Transaction not found');
  }

  if (transaction.userId.toString() !== req.user._id.toString()) {
    res.status(401);
    throw new Error('User not authorized');
  }

  const updatedTransaction = await Transaction.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.status(200).json(updatedTransaction);
});

const deleteTransaction = asyncHandler(async (req, res) => {
  const transaction = await Transaction.findById(req.params.id);

  if (!transaction) {
    res.status(404);
    throw new Error('Transaction not found');
  }

  if (transaction.userId.toString() !== req.user._id.toString()) {
    res.status(401);
    throw new Error('User not authorized');
  }
  
  const account = await Account.findById(transaction.accountId);
  if (account) {
    if (transaction.type === 'income') {
      account.balance -= transaction.amount;
    } else {
      account.balance += transaction.amount;
    }
    await account.save();
  }

  await transaction.deleteOne();

  res.status(200).json({ id: req.params.id });
});

export { getTransactions, addTransaction, updateTransaction, deleteTransaction };
