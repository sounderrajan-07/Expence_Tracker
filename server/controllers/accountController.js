import asyncHandler from 'express-async-handler';
import Account from '../models/Account.js';

const getAccounts = asyncHandler(async (req, res) => {
  const accounts = await Account.find({ userId: req.user._id });
  res.status(200).json(accounts);
});

const addAccount = asyncHandler(async (req, res) => {
  const { name, type, balance } = req.body;

  if (!name) {
    res.status(400);
    throw new Error('Please add an account name');
  }

  const account = await Account.create({
    userId: req.user._id,
    name,
    type,
    balance: balance || 0,
  });

  res.status(201).json(account);
});

const deleteAccount = asyncHandler(async (req, res) => {
  const account = await Account.findById(req.params.id);

  if (!account) {
    res.status(404);
    throw new Error('Account not found');
  }

  if (account.userId.toString() !== req.user._id.toString()) {
    res.status(401);
    throw new Error('User not authorized');
  }

  await account.deleteOne();

  res.status(200).json({ id: req.params.id });
});

export { getAccounts, addAccount, deleteAccount };
