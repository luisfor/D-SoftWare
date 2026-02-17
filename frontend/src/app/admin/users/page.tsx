'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import axios from 'axios';
import Link from 'next/link';
import { FaEdit, FaTrash, FaUserPlus, FaTimes, FaSave } from 'react-icons/fa';
import UserModal from '@/components/admin/UserModal';
import DeleteUserModal from '@/components/admin/DeleteUserModal';
import { Toaster, toast } from 'react-hot-toast';
import AdminLayout from '@/components/admin/AdminLayout';
import { useAuth } from '@/context/AuthContext';

interface User {
    id: number;
    name: string;
    email: string;
    role: 'admin' | 'editor' | 'user';
    isActive: boolean;
    createdAt: string;
}

export default function UsersPage() {
    const { user, isAuthenticated, isLoading: isAuthLoading } = useAuth();
    const router = useRouter();
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);

    // Redirect if not admin (double check)
    // We allow if role is admin OR if email is lcanedo12@gmail.com
    useEffect(() => {
        if (!isAuthLoading && isAuthenticated && user) {
            const email = user.email ? user.email.toLowerCase().trim() : '';
            if (user.role !== 'admin' && email !== 'lcanedo12@gmail.com') {
                console.warn('Redirecting unauthorized user:', email, user.role);
                toast.error('Acceso denegado');
                router.push('/admin/dashboard');
            }
        }
    }, [isAuthLoading, isAuthenticated, user, router]);

    // Modal State
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingUser, setEditingUser] = useState<User | null>(null);

    const fetchUsers = async () => {
        try {
            // Use Proxy to handle HttpOnly Cookie
            const response = await axios.get('/api/users');
            setUsers(response.data);
        } catch (error) {
            console.error('Error loading users', error);
            if ((error as any).response?.status === 401 || (error as any).response?.status === 403) {
                // Do not redirect automatically to avoid loop.
                // Just show error.
                toast.error('Sesión no válida o permisos insuficientes. Por favor recargue.');
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        // Simple auth check via proxy attempt
        fetchUsers();
    }, [router]);

    const [modalLoading, setModalLoading] = useState(false);

    // Handle Create/Update
    const handleSaveUser = async (userData: any) => {
        setModalLoading(true);
        try {
            if (editingUser) {
                // Update via Proxy
                const response = await axios.put(`/api/users/${editingUser.id}`, userData);
                const updatedUser = response.data;

                // Local Update
                setUsers(prevUsers => prevUsers.map(u => u.id === updatedUser.id ? updatedUser : u));

                toast.success('Usuario actualizado correctamente', {
                    style: { borderRadius: '10px', background: '#0ea5e9', color: '#fff' }, // Sky Blue
                    iconTheme: {
                        primary: '#fff',
                        secondary: '#0ea5e9',
                    },
                });
            } else {
                // Create via Proxy
                const response = await axios.post('/api/users', userData);
                const newUser = response.data;

                // Local Append (Silent Concatenation)
                setUsers(prevUsers => [newUser, ...prevUsers]);

                toast.success('Usuario creado exitosamente', {
                    style: { borderRadius: '10px', background: '#0ea5e9', color: '#fff' }, // Sky Blue
                    iconTheme: {
                        primary: '#fff',
                        secondary: '#0ea5e9',
                    },
                });
            }
            setIsModalOpen(false);
            setEditingUser(null);
        } catch (error: any) {
            console.error('Error saving user', error);
            const msg = error.response?.data?.message || 'Error al guardar usuario';
            toast.error(msg);
        } finally {
            setModalLoading(false);
        }
    };

    // Delete Modal State
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [userToDelete, setUserToDelete] = useState<User | null>(null);

    // Prepare Delete
    const handleDeleteClick = (user: User) => {
        setUserToDelete(user);
        setIsDeleteModalOpen(true);
    };

    // Confirm Delete
    const confirmDeleteUser = async () => {
        if (!userToDelete) return;
        setModalLoading(true);

        try {
            // Delete via Proxy
            await axios.delete(`/api/users/${userToDelete.id}`);
            // Local Remove
            setUsers(prevUsers => prevUsers.filter(u => u.id !== userToDelete.id));
            toast.success('Usuario eliminado correctamente', {
                style: { borderRadius: '10px', background: '#f87171', color: '#fff' }, // Red Coral-ish
                iconTheme: { primary: '#fff', secondary: '#f87171' }
            });
            setIsDeleteModalOpen(false);
            setUserToDelete(null);
        } catch (error: any) {
            console.error('Error deleting user', error);
            const msg = error.response?.data?.message || 'Error al eliminar usuario';
            toast.error(msg);
        } finally {
            setModalLoading(false);
        }
    };

    // Handle Toggle Status
    const handleToggleStatus = async (user: User) => {
        const previousUsers = [...users]; // Backup current state
        const newStatus = !user.isActive;

        // 1. Optimistic Update (Immediate Feedback)
        setUsers(prevUsers => prevUsers.map(u =>
            u.id === user.id ? { ...u, isActive: newStatus } : u
        ));

        try {
            // 2. API Call via Proxy (PUT)
            // We need to use the endpoint /api/users/[id]
            const response = await axios.put(`/api/users/${user.id}`, { isActive: newStatus });

            // 3. Confirm with Server Response
            const updatedUserFromServer = response.data;
            setUsers(prevUsers => prevUsers.map(u =>
                u.id === user.id ? { ...u, isActive: updatedUserFromServer.isActive } : u
            ));

            toast.success(`Usuario ${updatedUserFromServer.isActive ? 'activado' : 'desactivado'} correctamente`);
        } catch (error) {
            console.error('Error toggling status', error);
            toast.error('Error al cambiar estado, revirtiendo cambios...');

            // 4. Rollback on Error
            setUsers(previousUsers);
        }
    };

    const handleDeleteUser = async (userId: number) => {
        if (!confirm('¿Estás seguro de eliminar este usuario? Esta acción no se puede deshacer.')) return;

        try {
            await axios.delete(`/api/users/${userId}`);
            setUsers(prevUsers => prevUsers.filter(u => u.id !== userId));
            toast.success('Usuario eliminado correctamente');
        } catch (error) {
            console.error('Error deleting user', error);
            toast.error('Error al eliminar usuario');
        }
    };

    const openCreateModal = () => {
        setEditingUser(null);
        setIsModalOpen(true);
    };

    const openEditModal = (user: User) => {
        setEditingUser(user);
        setIsModalOpen(true);
    };

    if (loading) {
        return <div className="min-h-screen flex items-center justify-center dark:text-white">Cargando usuarios...</div>;
    }

    return (
        <AdminLayout>
            <Toaster position="top-right" />

            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">Gestión de Usuarios</h1>
                <button
                    onClick={openCreateModal}
                    className="w-full sm:w-auto px-5 py-2.5 bg-primary hover:bg-cyan-500 text-white rounded-lg transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 font-medium"
                >
                    <FaUserPlus /> Nuevo Usuario
                </button>
            </div>

            {/* Table wrapper - Hidden on Mobile, Visible on MD+ */}
            <div className="hidden md:block bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Usuarios Registrados</h2>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-gray-600 dark:text-gray-300">
                        <thead className="bg-gray-100 dark:bg-gray-700/50 uppercase font-bold text-xs">
                            <tr>
                                <th className="px-6 py-4">Usuario</th>
                                <th className="px-6 py-4">Rol</th>
                                <th className="px-6 py-4">Estado</th>
                                <th className="px-6 py-4">Fecha Registro</th>
                                <th className="px-6 py-4 text-right">Acciones</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                            {users.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                                        No se encontraron usuarios.
                                    </td>
                                </tr>
                            ) : (
                                users.map((user) => (
                                    <tr key={user.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors group">
                                        <td className="px-6 py-4">
                                            <div className="flex flex-col">
                                                <span className="font-bold text-gray-900 dark:text-white">{user.name}</span>
                                                <span className="text-xs text-gray-500">{user.email}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${user.role === 'admin'
                                                ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400'
                                                : user.role === 'editor'
                                                    ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                                                    : 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-400'
                                                }`}>
                                                {user.role}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <button
                                                    type="button"
                                                    onClick={() => handleToggleStatus(user)}
                                                    title={user.isActive ? 'Desactivar usuario' : 'Activar usuario'}
                                                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 ${!!user.isActive
                                                        ? 'bg-emerald-500 focus:ring-emerald-500'
                                                        : 'bg-gray-300 dark:bg-gray-600 focus:ring-gray-400'
                                                        }`}
                                                >
                                                    <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${!!user.isActive ? 'translate-x-6' : 'translate-x-1'}`} />
                                                </button>
                                                <span className={`text-xs font-semibold ${user.isActive ? 'text-emerald-600 dark:text-emerald-400' : 'text-gray-500 dark:text-gray-400'}`}>
                                                    {user.isActive ? 'ACTIVO' : 'INACTIVO'}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 font-mono text-xs">
                                            {new Date(user.createdAt).toLocaleDateString()}
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex justify-end gap-2 opacity-100 transition-opacity">
                                                <button
                                                    onClick={() => openEditModal(user)}
                                                    className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg transition-colors"
                                                    title="Editar"
                                                >
                                                    <FaEdit size={18} />
                                                </button>
                                                <button
                                                    onClick={() => handleDeleteClick(user)}
                                                    className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition-colors"
                                                    title="Eliminar"
                                                >
                                                    <FaTrash size={18} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Mobile Card View - Visible on Mobile, Hidden on MD+ */}
            <div className="md:hidden space-y-4">
                {users.length === 0 ? (
                    <div className="text-center p-8 text-gray-500 bg-white dark:bg-gray-800 rounded-xl">
                        No se encontraron usuarios.
                    </div>
                ) : (
                    users.map((user) => (
                        <div key={user.id} className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 flex flex-col gap-4">
                            {/* Card Header: Name & Role */}
                            <div className="flex justify-between items-start">
                                <div>
                                    <h3 className="font-bold text-lg text-gray-900 dark:text-white">{user.name}</h3>
                                    <p className="text-sm text-gray-500">{user.email}</p>
                                </div>
                                <span className={`px-2 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${user.role === 'admin'
                                    ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400'
                                    : user.role === 'editor'
                                        ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                                        : 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-400'
                                    }`}>
                                    {user.role}
                                </span>
                            </div>

                            {/* Card Body: Status & Date */}
                            <div className="flex justify-between items-center border-t border-gray-100 dark:border-gray-700 pt-3 mt-1">
                                <div className="flex items-center gap-2">
                                    <button
                                        type="button"
                                        onClick={() => handleToggleStatus(user)}
                                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 ${!!user.isActive
                                            ? 'bg-emerald-500 focus:ring-emerald-500'
                                            : 'bg-gray-300 dark:bg-gray-600 focus:ring-gray-400'
                                            }`}
                                    >
                                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${!!user.isActive ? 'translate-x-6' : 'translate-x-1'}`} />
                                    </button>
                                    <span className={`text-xs font-semibold ${user.isActive ? 'text-emerald-600 dark:text-emerald-400' : 'text-gray-500 dark:text-gray-400'}`}>
                                        {user.isActive ? 'ACTIVO' : 'INACTIVO'}
                                    </span>
                                </div>
                                <span className="text-xs text-gray-400 font-mono">
                                    {new Date(user.createdAt).toLocaleDateString()}
                                </span>
                            </div>

                            {/* Card Actions: Full Width Buttons */}
                            <div className="grid grid-cols-2 gap-3 pt-2">
                                <button
                                    onClick={() => openEditModal(user)}
                                    className="px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 dark:bg-blue-900/20 hover:bg-blue-100 dark:hover:bg-blue-900/30 rounded-lg transition-colors flex items-center justify-center gap-2"
                                >
                                    <FaEdit /> Editar
                                </button>
                                <button
                                    onClick={() => handleDeleteUser(user.id)}
                                    className="px-4 py-2 text-sm font-medium text-red-600 bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg transition-colors flex items-center justify-center gap-2"
                                >
                                    <FaTrash /> Eliminar
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Create/Edit Modal */}
            <UserModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={handleSaveUser}
                user={editingUser}
                isLoading={modalLoading}
            />

            {/* Delete Confirmation Modal */}
            <DeleteUserModal
                isOpen={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
                onConfirm={confirmDeleteUser}
                userName={userToDelete?.name}
                isLoading={modalLoading}
            />
        </AdminLayout>
    );
}
