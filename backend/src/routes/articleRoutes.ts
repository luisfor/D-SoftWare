import { Router } from 'express';
import {
    getAllArticles,
    getArticle,
    createArticle,
    updateArticle,
    deleteArticle
} from '../controllers/articleController';
import { authenticateToken } from '../middleware/auth';

const router = Router();

// Public Routes
router.get('/', getAllArticles); // List all (or filter by ?isActive=true)
router.get('/:slug', getArticle); // Get single

// Protected Routes (Admin)
router.post('/', authenticateToken, createArticle);
router.put('/:id', authenticateToken, updateArticle);
router.delete('/:id', authenticateToken, deleteArticle);

export default router;
