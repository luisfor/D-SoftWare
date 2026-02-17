import { Router } from 'express';
import { z } from 'zod';
import { getAllUsers, createUser, updateUser, deleteUser, getMe } from '../controllers/userController';
import { authenticateToken, authorizeAdmin } from '../middleware/auth';
import { validate } from '../middleware/validate';
import { createUserSchema, updateUserSchema } from '../schemas/authSchemas';

const router = Router();

// Protect this route with authentication middleware
router.get('/me', authenticateToken, getMe);

// Admin only routes
// Admin only routes
router.get('/', authenticateToken, authorizeAdmin, getAllUsers);
router.post('/', authenticateToken, authorizeAdmin, validate(z.object({ body: createUserSchema })), createUser);
router.put('/:id', authenticateToken, authorizeAdmin, validate(z.object({ body: updateUserSchema })), updateUser);
router.delete('/:id', authenticateToken, authorizeAdmin, deleteUser);

export default router;
