import { Request, Response } from 'express';
import User from '../models/User';
import bcrypt from 'bcryptjs';

// Get Current User (Self)
export const getMe = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.userId;
        const user = await User.findByPk(userId, {
            attributes: ['id', 'email', 'name', 'role']
        });

        if (!user) {
            return res.status(404).json({ message: 'Usuario no encontrado' });
        }

        res.json(user);
    } catch (error) {
        console.error('Error fetching current user:', error);
        res.status(500).json({ message: 'Error interno del servidor' });
    }
};

export const getAllUsers = async (req: Request, res: Response) => {
    try {
        const users = await User.findAll({
            attributes: ['id', 'email', 'name', 'role', 'isActive', 'createdAt', 'updatedAt'], // Exclude password
            order: [['createdAt', 'DESC']]
        });

        // Ensure isActive is boolean
        const secureUsers = users.map(user => {
            const u = user.toJSON();
            return {
                ...u,
                isActive: !!u.isActive // Force boolean conversion
            };
        });

        res.json(secureUsers);
    } catch (error) {
        console.error('Error fetching users:', error);
        res.status(500).json({ message: 'Error al obtener usuarios' });
    }
};

export const createUser = async (req: Request, res: Response) => {
    try {
        const { name, email, password, role, isActive } = req.body;

        const existingUser = await User.findOne({ where: { email } });
        if (existingUser) {
            return res.status(400).json({ message: 'El email ya está uso' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await User.create({
            name,
            email,
            password: hashedPassword,
            role,
            isActive: isActive ?? true,
        });

        const { password: _, ...userWithoutPassword } = newUser.toJSON();

        res.status(201).json(userWithoutPassword);
    } catch (error) {
        console.error('Error creating user:', error);
        res.status(500).json({ message: 'Error creando usuario' });
    }
};

export const updateUser = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { name, email, password, role, isActive } = req.body;

        console.log(`[UPDATE USER] ID: ${id}, Body:`, req.body); // Log request

        const userId = parseInt(id as string, 10);
        if (isNaN(userId)) {
            return res.status(400).json({ message: 'ID de usuario inválido' });
        }

        const user = await User.findByPk(userId);
        if (!user) {
            return res.status(404).json({ message: 'Usuario no encontrado' });
        }

        // Clean Update Object
        const updateData: any = {};
        if (name) updateData.name = name;
        if (email) updateData.email = email; // Ideally check uniqueness again if changed
        if (role) updateData.role = role;

        // Strict boolean conversion for isActive
        if (isActive !== undefined) {
            // Handle "true", "false", 1, 0, true, false
            updateData.isActive = isActive === true || isActive === 'true' || isActive === 1 || isActive === '1';
            console.log(`[UPDATE USER] Setting isActive to: ${updateData.isActive}`);
        }

        if (password) {
            updateData.password = await bcrypt.hash(password, 10);
        }

        await user.update(updateData);
        console.log(`[UPDATE USER] User ${userId} updated successfully.`); // Log success

        const { password: _, ...updatedUser } = user.toJSON();

        // Ensure explicit boolean in response
        const secureUser = {
            ...updatedUser,
            isActive: !!updatedUser.isActive
        };

        res.json(secureUser);

    } catch (error) {
        console.error('Error updating user:', error);
        res.status(500).json({ message: 'Error actualizando usuario' });
    }
};

export const deleteUser = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const userId = parseInt(id as string, 10);

        if (isNaN(userId)) {
            return res.status(400).json({ message: 'ID de usuario inválido' });
        }

        const user = await User.findByPk(userId);

        if (!user) {
            return res.status(404).json({ message: 'Usuario no encontrado' });
        }

        // Optional: Prevent deleting self or superadmin logic here
        await user.destroy();
        res.json({ message: 'Usuario eliminado correctamente' });

    } catch (error) {
        console.error('Error deleting user:', error);
        res.status(500).json({ message: 'Error eliminando usuario' });
    }
};

