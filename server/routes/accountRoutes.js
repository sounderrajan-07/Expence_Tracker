import express from 'express';
const router = express.Router();
import { getAccounts, addAccount, deleteAccount } from '../controllers/accountController.js';
import { protect } from '../middleware/authMiddleware.js';

router.route('/').get(protect, getAccounts).post(protect, addAccount);
router.route('/:id').delete(protect, deleteAccount);

export default router;
