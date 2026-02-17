'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useForm, Controller } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import api from '@/lib/api';
// import RichTextEditor from '@/components/RichTextEditor'; // Fixed SSR error below
import dynamic from 'next/dynamic';
const RichTextEditor = dynamic(() => import('@/components/RichTextEditor'), { ssr: false });
import { FaEye, FaSave, FaArrowLeft } from 'react-icons/fa';
import AdminLayout from '@/components/admin/AdminLayout';
import { toast, Toaster } from 'react-hot-toast';

// Schema matching backend validation
const articleSchema = z.object({
    title: z.string().min(3, 'El título debe tener al menos 3 caracteres'),
    excerpt: z.string().optional(),
    content: z.string().min(10, 'El contenido debe tener al menos 10 caracteres'),
    category: z.string().optional(),
    categoryId: z.coerce.number().min(1, 'Selecciona una categoría'),
    featuredImage: z.string().url('URL inválida').optional().or(z.literal('')),
    videoUrl: z.string().url('URL de video inválida').optional().or(z.literal('')),
    status: z.enum(['published', 'draft', 'archived']).optional(),
    publishedAt: z.string().optional().nullable(),
});

type ArticleFormData = z.infer<typeof articleSchema>;

interface Category {
    id: number;
    name: string;
}

export default function EditArticlePage() {
    const router = useRouter();
    const params = useParams();
    const [isLoading, setIsLoading] = useState(false);
    const [isFetching, setIsFetching] = useState(true);
    const [showPreview, setShowPreview] = useState(false);
    const [previewData, setPreviewData] = useState<ArticleFormData | null>(null);
    const [categories, setCategories] = useState<Category[]>([]);
    const [publishImmediately, setPublishImmediately] = useState(false);

    const {
        register,
        control,
        handleSubmit,
        watch,
        reset,
        formState: { errors },
    } = useForm<ArticleFormData>({
        resolver: zodResolver(articleSchema) as any,
        defaultValues: {
            title: '',
            excerpt: '',
            content: '',
            category: 'General',
            categoryId: 0,
            featuredImage: '',
            videoUrl: '',
            status: 'draft',
        },
    });

    useEffect(() => {
        const fetchData = async () => {
            if (!params.id) return;
            try {
                const [articleRes, categoriesRes] = await Promise.all([
                    api.get(`/articles/id/${params.id}`), // Use explicit ID endpoint
                    api.get('/categories')
                ]);

                const article = articleRes.data;
                console.log('EDIT PAGE - API RESPONSE:', article); // DEBUG
                setCategories(categoriesRes.data);
                console.log('EDIT PAGE - CATEGORIES:', categoriesRes.data); // DEBUG

                // Map status to checkbox
                setPublishImmediately(article.status === 'published');

                const formData = {
                    title: article.title,
                    excerpt: article.excerpt || '',
                    content: article.content,
                    category: article.category?.name || article.category || 'General', // Handle object/string diffs
                    categoryId: article.categoryId || 0,
                    featuredImage: article.featuredImage || '',
                    videoUrl: article.videoUrl || '',
                    status: article.status,
                    publishedAt: article.publishedAt
                };

                console.log('EDIT PAGE - FORM DATA TO RESET:', formData); // DEBUG
                reset(formData);
            } catch (error) {
                console.error('Error fetching data:', error);
                toast.error('Error al cargar datos. Verifica la consola.');
                // router.push('/admin/dashboard'); // Don't auto redirect, let user see error
            } finally {
                setIsFetching(false);
            }
        };

        fetchData();
    }, [params.id, reset, router]);

    // Watch values for preview
    const formValues = watch();

    const onSubmit = async (data: ArticleFormData) => {
        setIsLoading(true);
        try {
            // Find category name for legacy field
            const selectedCategory = categories.find(c => c.id === data.categoryId);

            // Map checkbox to status
            const finalStatus = publishImmediately ? 'published' : 'draft';

            const payload = {
                ...data,
                category: selectedCategory ? selectedCategory.name : 'General',
                status: finalStatus
            };

            await api.put(`/articles/${params.id}`, payload);
            toast.success('Editado correctamente');
            router.push('/admin/dashboard');
        } catch (error: any) {
            console.error('Failed to update article', error);
            console.log('PAYLOAD SENT:', payload); // Debug payload

            let msg = error.response?.data?.message || 'Error al actualizar el artículo';

            // If validation errors exist, show the first one
            if (error.response?.data?.errors && Array.isArray(error.response.data.errors)) {
                const firstError = error.response.data.errors[0];
                msg = `${msg}: ${firstError.path} - ${firstError.message}`;
            }

            toast.error(msg);
        } finally {
            setIsLoading(false);
        }
    };

    const handlePreview = () => {
        setPreviewData(formValues);
        setShowPreview(true);
    };

    if (isFetching) {
        return (
            <AdminLayout>
                <div className="flex justify-center items-center h-64">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
                </div>
            </AdminLayout>
        );
    }

    return (
        <AdminLayout>
            <Toaster position="top-right" />
            <div className="max-w-5xl mx-auto">
                <div className="flex items-center justify-between mb-8">
                    <button
                        onClick={() => router.back()}
                        className="flex items-center text-gray-600 dark:text-gray-400 hover:text-primary transition-colors"
                    >
                        <FaArrowLeft className="mr-2" /> Volver
                    </button>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Editar Artículo</h1>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                        {/* Title */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Título</label>
                            <input
                                {...register('title')}
                                className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                                placeholder="Título del artículo"
                            />
                            {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title.message}</p>}
                        </div>

                        {/* Category Select */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Categoría</label>
                            <select
                                {...register('categoryId')}
                                className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none appearance-none"
                            >
                                <option value="0">Selecciona una categoría</option>
                                {categories.map((cat) => (
                                    <option key={cat.id} value={cat.id}>
                                        {cat.name}
                                    </option>
                                ))}
                            </select>
                            {errors.categoryId && <p className="text-red-500 text-xs mt-1">{errors.categoryId.message}</p>}
                        </div>

                        {/* Excerpt */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Extracto (Resumen)</label>
                            <textarea
                                {...register('excerpt')}
                                rows={3}
                                className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                                placeholder="Breve descripción para la lista de artículos..."
                            />
                        </div>

                        {/* Featured Image URL */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">URL de Imagen Destacada</label>
                            <input
                                {...register('featuredImage')}
                                className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                                placeholder="https://example.com/image.jpg"
                            />
                            {errors.featuredImage && <p className="text-red-500 text-xs mt-1">{errors.featuredImage.message}</p>}
                        </div>

                        {/* Video URL */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">URL de Video (YouTube/Vimeo)</label>
                            <input
                                {...register('videoUrl')}
                                className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                                placeholder="https://youtube.com/watch?v=..."
                            />
                            {errors.videoUrl && <p className="text-red-500 text-xs mt-1">{errors.videoUrl.message}</p>}
                        </div>

                        {/* Rich Text Editor */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Contenido</label>
                            <Controller
                                name="content"
                                control={control}
                                render={({ field }) => (
                                    <RichTextEditor value={field.value} onChange={field.onChange} />
                                )}
                            />
                            {errors.content && <p className="text-red-500 text-xs mt-1">{errors.content.message}</p>}
                        </div>

                        {/* Status Toggle */}
                        <div className="flex items-center">
                            <input
                                type="checkbox"
                                checked={publishImmediately}
                                onChange={(e) => setPublishImmediately(e.target.checked)}
                                id="publishImmediately"
                                className="w-4 h-4 text-primary bg-gray-100 border-gray-300 rounded focus:ring-primary dark:ring-offset-gray-800 dark:bg-gray-700 dark:border-gray-600"
                            />
                            <label htmlFor="publishImmediately" className="ml-2 text-sm font-medium text-gray-900 dark:text-gray-300">
                                Publicar inmediatamente
                            </label>
                        </div>

                        {/* Actions */}
                        <div className="flex justify-end gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                            <button
                                type="button"
                                onClick={handlePreview}
                                className="flex items-center px-6 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                            >
                                <FaEye className="mr-2" /> Vista Previa
                            </button>
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="flex items-center px-6 py-2.5 rounded-lg bg-primary hover:bg-primary/90 text-white font-semibold shadow-lg shadow-primary/30 transition-all disabled:opacity-50"
                            >
                                {isLoading ? 'Guardando...' : <><FaSave className="mr-2" /> Actualizar Artículo</>}
                            </button>
                        </div>
                    </form>
                </div>
            </div>

            {/* Preview Modal */}
            {showPreview && previewData && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
                    <div className="bg-white dark:bg-gray-900 w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl relative">
                        <div className="sticky top-0 bg-white dark:bg-gray-900 p-4 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center">
                            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Vista Previa</h2>
                            <button
                                onClick={() => setShowPreview(false)}
                                className="text-gray-500 hover:text-red-500 transition-colors"
                            >
                                Cerrar
                            </button>
                        </div>
                        <div className="p-8">
                            {previewData.featuredImage && (
                                <img src={previewData.featuredImage} alt="Featured" className="w-full h-64 object-cover rounded-xl mb-8" />
                            )}
                            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">{previewData.title}</h1>
                            {previewData.excerpt && (
                                <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 italic">{previewData.excerpt}</p>
                            )}
                            <div
                                className="prose prose-lg dark:prose-invert max-w-none"
                                dangerouslySetInnerHTML={{ __html: previewData.content }}
                            />
                        </div>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}
