import { Router } from 'express';
import { login } from '../controllers/authController';
import { validate } from '../middleware/validate';
import { loginSchema } from '../schemas/authSchemas';
import { z } from 'zod';

const router = Router();

// Wrap schema to match middleware expectation (req.body)
const validateLogin = validate(z.object({ body: loginSchema }));

router.post('/login', validateLogin, login);

export default router;
