import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaSave, FaUserPlus, FaEdit, FaSpinner } from 'react-icons/fa';
import { z } from 'zod';
import ConfirmModal from './ConfirmModal';

interface User {
    id?: number;
    name: string;
    email: string;
    role: 'admin' | 'editor' | 'user';
    isActive: boolean;
    password?: string;
}

interface UserModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (user: User) => Promise<void> | void;
    user?: User | null; // Null means creating new user
    isLoading?: boolean;
}

// Zod Schema Definition
const baseUserSchema = z.object({
    id: z.number().optional(),
    name: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
    email: z.string().email('Email inválido'),
    role: z.enum(['admin', 'editor', 'user']),
    isActive: z.boolean(),
    password: z.string().optional(),
});

const userSchema = baseUserSchema.refine((data) => {
    // Password required for new users
    if (!data.id && (!data.password || data.password.length < 8)) {
        return false;
    }
    // If editing and password provided, must be >= 8 chars
    if (data.id && data.password && data.password.length > 0 && data.password.length < 8) {
        return false;
    }
    return true;
}, {
    message: 'La contraseña debe tener al menos 8 caracteres',
    path: ['password']
});

export default function UserModal({ isOpen, onClose, onSave, user, isLoading = false }: UserModalProps) {
    const [formData, setFormData] = useState<User>({
        name: '',
        email: '',
        role: 'user',
        isActive: true,
        password: '',
    });

    const [errors, setErrors] = useState<{ [key: string]: string }>({});

    // Confirmation State
    const [isConfirmOpen, setIsConfirmOpen] = useState(false);

    useEffect(() => {
        if (user) {
            setFormData({
                ...user,
                // Ensure isActive is boolean, handle potential API numbers
                isActive: user.isActive === true || (user.isActive as any) === 1,
                password: ''
            });
        } else {
            setFormData({
                name: '',
                email: '',
                role: 'user',
                isActive: true,
                password: '',
            });
        }
        setErrors({});
        setIsConfirmOpen(false); // Reset on open
    }, [user, isOpen]);

    const validate = () => {
        const result = userSchema.safeParse({ ...formData, id: user?.id });
        if (!result.success) {
            const newErrors: { [key: string]: string } = {};
            // Force safe access to errors
            (result.error as any).errors.forEach((err: any) => {
                if (err.path[0]) {
                    newErrors[err.path[0] as string] = err.message;
                }
            });
            setErrors(newErrors);
            return false;
        }
        setErrors({});
        return true;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (validate()) {
            // Instead of saving directly, open confirmation
            setIsConfirmOpen(true);
        }
    };

    const handleConfirmSave = async () => {
        const dataToSave = { ...formData };
        if (!dataToSave.password || dataToSave.password.trim() === '') {
            delete dataToSave.password;
        }
        await onSave(dataToSave);
        setIsConfirmOpen(false);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <div className="fixed inset-0 z-50 flex items-center justify-center md:p-4">
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={!isLoading ? onClose : undefined}
                            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
                        />

                        {/* Modal Content - Responsive: Full Screen on Mobile, Card on Desktop */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="relative w-full h-full md:h-auto md:max-w-md bg-white/95 dark:bg-gray-800/95 backdrop-blur-xl border border-white/20 dark:border-gray-700/50 md:rounded-2xl shadow-2xl overflow-hidden flex flex-col"
                        >
                            {/* Header */}
                            <div className="flex items-center justify-between p-4 md:p-6 border-b border-gray-100 dark:border-gray-700 shrink-0">
                                <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                                    {user ? <FaEdit className="text-primary" /> : <FaUserPlus className="text-primary" />}
                                    {user ? 'Editar Usuario' : 'Nuevo Usuario'}
                                </h2>
                                <button
                                    onClick={onClose}
                                    disabled={isLoading}
                                    className="p-2 -mr-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors disabled:opacity-50"
                                >
                                    <FaTimes size={20} />
                                </button>
                            </div>

                            {/* Scrollable Form Content */}
                            <div className="flex-1 overflow-y-auto custom-scrollbar">
                                <form onSubmit={handleSubmit} className="p-4 md:p-6 space-y-4">

                                    {/* Name */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Nombre</label>
                                        <input
                                            type="text"
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            className="w-full px-4 py-3 md:py-2 rounded-lg bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-600 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all disabled:opacity-50"
                                            placeholder="Ej. Juan Pérez"
                                            disabled={isLoading}
                                        />
                                        {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                                    </div>

                                    {/* Email */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
                                        <input
                                            type="email"
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            className="w-full px-4 py-3 md:py-2 rounded-lg bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-600 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all disabled:opacity-50"
                                            placeholder="ejemplo@dsoftware.com"
                                            disabled={isLoading}
                                        />
                                        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                                    </div>

                                    {/* Role & Status Row */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Rol</label>
                                            <select
                                                value={formData.role}
                                                onChange={(e) => setFormData({ ...formData, role: e.target.value as any })}
                                                className="w-full px-4 py-3 md:py-2 rounded-lg bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-600 focus:ring-2 focus:ring-primary outline-none transition-all appearance-none disabled:opacity-50"
                                                disabled={isLoading}
                                            >
                                                <option value="user">Usuario</option>
                                                <option value="editor">Editor</option>
                                                <option value="admin">Administrador</option>
                                            </select>
                                        </div>

                                        <div className="flex items-center pt-2 md:pt-6">
                                            <label className="flex items-center cursor-pointer relative w-full md:w-auto p-3 md:p-0 border md:border-none border-gray-200 dark:border-gray-700 rounded-lg md:rounded-none bg-gray-50 dark:bg-gray-900/30 md:bg-transparent">
                                                <input
                                                    type="checkbox"
                                                    checked={formData.isActive}
                                                    onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                                                    className="sr-only peer"
                                                    disabled={isLoading}
                                                />
                                                <div className="w-11 h-6 bg-gray-200 dark:bg-gray-700 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[16px] md:after:top-[2px] after:left-[16px] md:after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                                                <span className="ml-3 text-sm font-medium text-gray-700 dark:text-gray-300 flex-1">Usuario Activo</span>
                                            </label>
                                        </div>
                                    </div>

                                    {/* Password */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                            {user ? 'Nueva Contraseña (Opcional)' : 'Contraseña'}
                                        </label>
                                        <input
                                            type="password"
                                            value={formData.password}
                                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                            className="w-full px-4 py-3 md:py-2 rounded-lg bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-600 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all disabled:opacity-50"
                                            placeholder={user ? "********" : "Mínimo 8 caracteres"}
                                            disabled={isLoading}
                                        />
                                        {user && <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Deja en blanco para mantener la contraseña actual</p>}
                                        {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
                                    </div>
                                </form>
                            </div>

                            {/* Footer Actions - Sticky Bottom on Mobile */}
                            <div className="p-4 md:p-6 border-t border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 shrink-0 flex flex-col-reverse md:flex-row gap-3">
                                <button
                                    type="button"
                                    onClick={onClose}
                                    disabled={isLoading}
                                    className="w-full md:w-auto px-4 py-3 md:py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors disabled:opacity-50"
                                >
                                    Cancelar
                                </button>
                                <button
                                    onClick={handleSubmit}
                                    disabled={isLoading}
                                    className="w-full md:w-auto px-4 py-3 md:py-2 text-sm font-bold text-white bg-gradient-to-r from-primary to-cyan-500 hover:from-primary/90 hover:to-cyan-400 rounded-lg shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                                >
                                    {isLoading ? <FaSpinner className="animate-spin" /> : <FaSave />}
                                    {isLoading ? 'Guardando...' : (user ? 'Guardar Cambios' : 'Crear Usuario')}
                                </button>
                            </div>
                        </motion.div>
                    </div>

                    {/* Nested Confirmation Modal */}
                    <ConfirmModal
                        isOpen={isConfirmOpen}
                        onClose={() => setIsConfirmOpen(false)}
                        onConfirm={handleConfirmSave}
                        title={user ? '¿Guardar cambios?' : '¿Crear nuevo usuario?'}
                        message={
                            <span>
                                Estás a punto de {user ? 'actualizar los datos de' : 'crear al usuario'}{' '}
                                <span className="font-bold">{formData.name}</span>.
                                <br />¿Deseas continuar?
                            </span>
                        }
                        confirmText={user ? 'Actualizar' : 'Crear Usuario'}
                        variant="primary"
                        isLoading={isLoading}
                    />
                </>
            )}
        </AnimatePresence>
    );
}
