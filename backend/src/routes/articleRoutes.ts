import { Router } from 'express';
import {
    getAllArticles,
    getArticle,
    createArticle,
    updateArticle,
    deleteArticle
} from '../controllers/articleController';
import { authenticateToken } from '../middleware/auth';
import { validate } from '../middleware/validate';
import { createArticleSchema, updateArticleSchema, articleIdSchema } from '../schemas';

const router = Router();

// Public Routes
router.get('/', getAllArticles); // List all (or filter by ?isActive=true)
router.get('/:slug', getArticle); // Get single

// Protected Routes (Admin)
router.post('/', authenticateToken, validate(createArticleSchema), createArticle);
router.put('/:id', authenticateToken, validate(updateArticleSchema), updateArticle);
router.delete('/:id', authenticateToken, validate(articleIdSchema), deleteArticle);

export default router;
