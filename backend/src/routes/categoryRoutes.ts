import { Router } from 'express';
import { getAllCategories, createCategory } from '../controllers/categoryController';
import { authenticateToken, authorizeAdmin } from '../middleware/auth';

const router = Router();

// Public route to get categories (e.g., for filters)
router.get('/', getAllCategories);

// Admin only route to create categories
router.post('/', authenticateToken, authorizeAdmin, createCategory);

export default router;
