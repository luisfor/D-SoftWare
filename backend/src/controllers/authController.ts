import { Request, Response } from 'express';
import { AuthService } from '../services/authService';
import { loginSchema } from '../schemas/authSchemas';

const authService = new AuthService();

export const login = async (req: Request, res: Response) => {
    try {
        // 1. Call Service (Input is validated by middleware)
        const { token, user } = await authService.login(req.body);

        // 2. Return Response
        res.json({ token, user });
    } catch (error: any) {
        console.error('Login error:', error);

        // Handle expected errors (invalid credentials)
        if (error.message === 'Credenciales inválidas') {
            return res.status(401).json({ message: 'Contraseña incorrecta' }); // More specific if desired, or keep generic
        }
        if (error.message === 'Usuario no registrado') {
            return res.status(404).json({ message: 'El usuario no está registrado.' });
        }

        // unexpected errors
        res.status(500).json({ message: 'Error interno del servidor' });
    }
};
