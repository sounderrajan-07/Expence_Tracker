import express from 'express';
const router = express.Router();
import { getCategories, addCategory, deleteCategory } from '../controllers/categoryController.js';
import { protect } from '../middleware/authMiddleware.js';

router.route('/').get(protect, getCategories).post(protect, addCategory);
router.route('/:id').delete(protect, deleteCategory);

export default router;
