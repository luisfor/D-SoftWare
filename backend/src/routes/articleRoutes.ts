import { Router } from 'express';
import {
    getAllArticles,
    getArticle,
    getArticleById,
    createArticle,
    updateArticle,
    deleteArticle
} from '../controllers/articleController';
import { authenticateToken, authorizeAdmin } from '../middleware/auth';
import { validate } from '../middleware/validate';
import { createArticleSchema, updateArticleSchema, articleIdSchema } from '../schemas';

const router = Router();

// Public Routes
router.get('/', getAllArticles); // List all (or filter by ?isActive=true)
router.get('/id/:id', getArticleById); // Get single by ID (Explicit)
router.get('/:slug', getArticle); // Get single by Slug

// Protected Routes (Admin)
router.post('/', authenticateToken, validate(createArticleSchema), createArticle);
router.put('/:id', authenticateToken, validate(updateArticleSchema), updateArticle);
router.delete('/:id', authenticateToken, authorizeAdmin, validate(articleIdSchema), deleteArticle);

export default router;
