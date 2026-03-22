import asyncHandler from 'express-async-handler';
import Category from '../models/Category.js';

const getCategories = asyncHandler(async (req, res) => {
  const categories = await Category.find({ userId: req.user._id });
  res.status(200).json(categories);
});

const addCategory = asyncHandler(async (req, res) => {
  const { name, type, color, icon } = req.body;

  if (!name || !type) {
    res.status(400);
    throw new Error('Please add all required fields');
  }

  const category = await Category.create({
    userId: req.user._id,
    name,
    type,
    color,
    icon,
  });

  res.status(201).json(category);
});

const deleteCategory = asyncHandler(async (req, res) => {
  const category = await Category.findById(req.params.id);

  if (!category) {
    res.status(404);
    throw new Error('Category not found');
  }

  if (category.userId.toString() !== req.user._id.toString()) {
    res.status(401);
    throw new Error('User not authorized');
  }

  await category.deleteOne();

  res.status(200).json({ id: req.params.id });
});

export { getCategories, addCategory, deleteCategory };
