import asyncHandler from 'express-async-handler';
import Budget from '../models/Budget.js';

const getBudgets = asyncHandler(async (req, res) => {
  const budgets = await Budget.find({ userId: req.user._id }).populate('categoryId', 'name color icon');
  res.status(200).json(budgets);
});

const setBudget = asyncHandler(async (req, res) => {
  const { categoryId, amount, month, year } = req.body;

  if (!categoryId || !amount || !month || !year) {
    res.status(400);
    throw new Error('Please add all required fields');
  }

  let budget = await Budget.findOne({
    userId: req.user._id,
    categoryId,
    month,
    year,
  });

  if (budget) {
    budget.amount = amount;
    const updatedBudget = await budget.save();
    res.status(200).json(updatedBudget);
  } else {
    budget = await Budget.create({
      userId: req.user._id,
      categoryId,
      amount,
      month,
      year,
    });
    res.status(201).json(budget);
  }
});

const deleteBudget = asyncHandler(async (req, res) => {
  const budget = await Budget.findById(req.params.id);

  if (!budget) {
    res.status(404);
    throw new Error('Budget not found');
  }

  if (budget.userId.toString() !== req.user._id.toString()) {
    res.status(401);
    throw new Error('User not authorized');
  }

  await budget.deleteOne();

  res.status(200).json({ id: req.params.id });
});

export { getBudgets, setBudget, deleteBudget };
