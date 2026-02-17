'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import Link from 'next/link';
import { FaEdit, FaTrash, FaPlus, FaNewspaper, FaEye, FaUsers } from 'react-icons/fa';
import { Toaster, toast } from 'react-hot-toast';
import AdminLayout from '@/components/admin/AdminLayout';
import { useAuth } from '@/context/AuthContext';

interface Article {
    id: number;
    title: string;
    description: string;
    category: string;
    imageUrl: string;
    publishedAt: string | null;
    createdAt: string;
    slug: string;
    status: 'published' | 'draft' | 'archived';
}

export default function DashboardPage() {
    const router = useRouter();
    const { user, isLoading: authLoading } = useAuth();
    const [articles, setArticles] = useState<Article[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const checkAuth = () => {
            const token = localStorage.getItem('token');
            if (!token) {
                router.push('/admin/login');
            } else {
                fetchArticles();
            }
        };
        checkAuth();
    }, [router]);

    const fetchArticles = async () => {
        try {
            const response = await api.get('/articles');
            // Ensure we're setting an array
            const data = Array.isArray(response.data) ? response.data :
                (response.data.data ? response.data.data : []);
            setArticles(data);
        } catch (error) {
            console.error('Error loading articles', error);
            toast.error('Error al cargar los artículos');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: number) => {
        if (!confirm('¿Estás seguro de eliminar este artículo?')) return;

        try {
            await api.delete(`/articles/${id}`);
            setArticles(articles.filter(article => article.id !== id));
            toast.success('Artículo eliminado correctamente');
        } catch (error) {
            console.error('Error deleting article', error);
            toast.error('Error al eliminar el artículo');
        }
    };

    const formatDate = (dateString: string | null) => {
        if (!dateString) return 'Borrador'; // Or 'Sin fecha'
        try {
            return new Date(dateString).toLocaleDateString();
        } catch (e) {
            return 'Fecha inválida';
        }
    };

    if (loading || authLoading) {
        return <div className="min-h-screen flex items-center justify-center dark:text-white">Cargando panel...</div>;
    }

    return (
        <AdminLayout>
            <Toaster position="top-right" />

            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                    <FaNewspaper className="text-primary" /> Gestión de Blog
                </h1>
                <div className="flex gap-2 w-full sm:w-auto">
                    {(user?.role === 'admin' || user?.email === 'lcanedo12@gmail.com') && (
                        <Link
                            href="/admin/users"
                            className="flex-1 sm:flex-none px-5 py-2.5 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-all shadow-sm hover:shadow-md flex items-center justify-center gap-2 font-medium"
                        >
                            <FaUsers /> Gestionar Usuarios
                        </Link>
                    )}
                    <Link
                        href="/admin/articles/create"
                        className="flex-1 sm:flex-none px-5 py-2.5 bg-primary hover:bg-cyan-500 text-white rounded-lg transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 font-medium"
                    >
                        <FaPlus /> Nuevo Artículo
                    </Link>
                </div>
            </div>

            {/* Desktop Table - Hidden on Mobile */}
            <div className="hidden md:block bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Artículos Publicados</h2>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-gray-600 dark:text-gray-300">
                        <thead className="bg-gray-100 dark:bg-gray-700/50 uppercase font-bold text-xs">
                            <tr>
                                <th className="px-6 py-4">Título</th>
                                <th className="px-6 py-4 text-center">Categoría</th>
                                <th className="px-6 py-4 text-center">Estado</th>
                                <th className="px-6 py-4 text-center">Fecha Pub.</th>
                                <th className="px-6 py-4 text-right">Acciones</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                            {articles.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                                        No hay artículos publicados aún.
                                    </td>
                                </tr>
                            ) : (
                                articles.map((article) => (
                                    <tr key={article.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors">
                                        <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">
                                            {article.title}
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <span className="px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
                                                {article.category || 'General'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <span className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${article.status === 'published' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                                                article.status === 'draft' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' :
                                                    'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300'
                                                }`}>
                                                {article.status === 'published' ? 'Publicado' : article.status === 'draft' ? 'Borrador' : 'Archivado'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 font-mono text-xs text-center">
                                            {formatDate(article.publishedAt)}
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex justify-end items-center gap-2">
                                                <Link
                                                    href={`/blog/${article.slug}`}
                                                    target="_blank"
                                                    className="p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                                                    title="Ver"
                                                >
                                                    <FaEye size={18} />
                                                </Link>
                                                <Link
                                                    href={`/admin/articles/edit/${article.id}`}
                                                    className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg transition-colors"
                                                    title="Editar"
                                                >
                                                    <FaEdit size={18} />
                                                </Link>
                                                <button
                                                    onClick={() => handleDelete(article.id)}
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
                {articles.length === 0 ? (
                    <div className="text-center p-8 text-gray-500 bg-white dark:bg-gray-800 rounded-xl">
                        No hay artículos publicados aún.
                    </div>
                ) : (
                    articles.map((article) => (
                        <div key={article.id} className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 flex flex-col gap-4">
                            {/* Card Content */}
                            <div>
                                <div className="flex justify-between items-start mb-2">
                                    <span className="px-2 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
                                        {article.category || 'General'}
                                    </span>
                                    <span className="text-xs text-gray-400 font-mono">
                                        {formatDate(article.createdAt)}
                                    </span>
                                </div>
                                <h3 className="font-bold text-lg text-gray-900 dark:text-white leading-tight">
                                    {article.title}
                                </h3>
                            </div>

                            {/* Card Actions: Full Width Buttons */}
                            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-gray-100 dark:border-gray-700 mt-1">
                                <Link
                                    href={`/blog/${article.slug}`}
                                    target="_blank"
                                    className="px-3 py-2 text-sm font-medium text-gray-600 bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors flex items-center justify-center gap-2"
                                >
                                    <FaEye /> Ver
                                </Link>
                                <Link
                                    href={`/admin/articles/edit/${article.id}`}
                                    className="px-3 py-2 text-sm font-medium text-blue-600 bg-blue-50 dark:bg-blue-900/20 hover:bg-blue-100 dark:hover:bg-blue-900/30 rounded-lg transition-colors flex items-center justify-center gap-2"
                                >
                                    <FaEdit /> Editar
                                </Link>
                                {user?.role === 'admin' && (
                                    <button
                                        onClick={() => handleDelete(article.id)}
                                        className="px-3 py-2 text-sm font-medium text-red-600 bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg transition-colors flex items-center justify-center gap-2"
                                    >
                                        <FaTrash /> Eliminar
                                    </button>
                                )}
                            </div>
                        </div>
                    ))
                )}
            </div>
        </AdminLayout>
    );
}
