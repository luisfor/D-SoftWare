import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

interface AuthRequest extends Request {
    user?: any;
}

export const authenticateToken = (req: AuthRequest, res: Response, next: NextFunction) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) {
        return res.status(401).json({ message: 'Access denied. No token provided.' });
    }

    try {
        const secret = process.env.JWT_SECRET || 'super_secret_key_change_me';
        const decoded = jwt.verify(token, secret);
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(403).json({ message: 'Invalid token.' });
    }
};

export const authorizeAdmin = (req: AuthRequest, res: Response, next: NextFunction) => {
    console.log('[Auth Middleware] Checking admin access for user:', req.user);

    if (!req.user) {
        return res.status(401).json({ message: 'Access denied. No user found.' });
    }

    const email = req.user.email ? req.user.email.toLowerCase().trim() : '';
    const role = req.user.role;

    if (role === 'admin' || email === 'lcanedo12@gmail.com') {
        next();
    } else {
        console.warn(`[Auth Middleware] Access denied for ${email} with role ${role}`);
        res.status(403).json({ message: 'Access denied. Admin privileges required.' });
    }
};
