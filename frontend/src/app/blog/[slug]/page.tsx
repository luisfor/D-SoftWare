'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import api from '@/lib/api';
import { FaCalendar, FaUser, FaArrowLeft, FaClock, FaTag, FaArrowRight } from 'react-icons/fa';
import Link from 'next/link';
import { motion } from 'framer-motion';
import BlogContactButton from '@/components/BlogContactButton';

interface Article {
    id: number;
    title: string;
    content: string;
    featuredImage: string;
    publishedAt: string | null;
    createdAt: string;
    updatedAt: string;
    slug: string;
    excerpt?: string; // Optional for related
}

export default function ArticlePage() {
    const { slug } = useParams();
    const [article, setArticle] = useState<Article | null>(null);
    const [relatedArticles, setRelatedArticles] = useState<Article[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        if (!slug) return;

        const fetchArticleData = async () => {
            try {
                // 1. Fetch Main Article
                const res = await api.get(`/articles/${slug}`);
                const currentArticle = res.data;
                setArticle(currentArticle);

                // 2. Fetch Related (Recent) Articles
                // We fetch 4 recent articles and filter out the current one to show 3
                const relatedRes = await api.get('/articles?limit=4&status=published');
                const allRecent = relatedRes.data || [];

                const filtered = allRecent
                    .filter((a: Article) => a.id !== currentArticle.id)
                    .slice(0, 3);

                setRelatedArticles(filtered);

            } catch (err) {
                console.error('Failed to load article', err);
                setError(true);
            } finally {
                setLoading(false);
            }
        };

        fetchArticleData();
    }, [slug]);

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
                    <p className="text-gray-500 dark:text-gray-400 font-medium animate-pulse">Cargando contenido...</p>
                </div>
            </div>
        );
    }

    if (error || !article) {
        return (
            <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col items-center justify-center text-center p-4">
                <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 max-w-md w-full">
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Artículo no encontrado</h1>
                    <p className="text-gray-600 dark:text-gray-300 mb-8">
                        Lo sentimos, el artículo que buscas no existe o ha sido movido.
                    </p>
                    <Link
                        href="/blog"
                        className="inline-flex items-center justify-center px-6 py-3 bg-primary hover:bg-cyan-500 text-white font-bold rounded-xl transition-all shadow-md hover:shadow-lg w-full group"
                    >
                        <FaArrowLeft className="mr-2 group-hover:-translate-x-1 transition-transform" /> Volver al Blog
                    </Link>
                </div>
            </div>
        );
    }

    // Calculate reading time (approx)
    const wordCount = article.content.split(/\s+/).length;
    const readingTime = Math.ceil(wordCount / 200);

    return (
        <div className="bg-gray-50 dark:bg-gray-900 min-h-screen font-sans">
            {/* Progress Bar (Optional - could be added later) */}

            <article className="pt-24 pb-16">

                {/* 1. Header Section */}
                <header className="px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto mb-10">
                    <Link
                        href="/blog"
                        className="inline-flex items-center text-sm font-bold text-gray-500 hover:text-primary mb-8 transition-colors uppercase tracking-wider group"
                    >
                        <FaArrowLeft className="mr-2 group-hover:-translate-x-1 transition-transform" /> Volver al Blog
                    </Link>

                    {/* Badge (Static 'Tecnología' for now, or fetch category if avail) */}
                    <div className="mb-6">
                        <span className="bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest inline-flex items-center">
                            <FaTag className="mr-2" size={10} /> Blog
                        </span>
                    </div>

                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 dark:text-white mb-8 leading-tight tracking-tight">
                        {article.title}
                    </h1>

                    <div className="flex flex-wrap items-center gap-6 text-sm text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-gray-800 pb-8">
                        <div className="flex items-center font-medium bg-white dark:bg-gray-800 px-3 py-1.5 rounded-lg shadow-sm">
                            <div className="w-6 h-6 bg-gradient-to-tr from-primary to-cyan-400 rounded-full flex items-center justify-center text-white text-xs mr-2 font-bold">
                                D
                            </div>
                            <span className="text-gray-900 dark:text-white">D-Software Team</span>
                        </div>
                        <div className="flex items-center">
                            <FaCalendar className="mr-2 text-gray-400" />
                            <span>{new Date(article.publishedAt || article.createdAt).toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                        </div>
                        <div className="flex items-center">
                            <FaClock className="mr-2 text-gray-400" />
                            <span>{readingTime} min de lectura</span>
                        </div>
                    </div>
                </header>

                {/* 2. Featured Image */}
                {article.featuredImage && (
                    <div className="px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto mb-16">
                        <div className="rounded-2xl overflow-hidden shadow-2xl ring-1 ring-gray-900/5 dark:ring-white/10 aspect-video relative group">
                            <img
                                src={article.featuredImage}
                                alt={article.title}
                                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
                        </div>
                    </div>
                )}

                {/* 3. Content Body (Restricted Width for Readability) */}
                <div className="px-4 sm:px-6 lg:px-8">
                    <div
                        className="prose prose-lg md:prose-xl dark:prose-invert max-w-3xl mx-auto 
                        prose-headings:font-bold prose-headings:text-gray-900 dark:prose-headings:text-white prose-headings:tracking-tight
                        prose-p:text-gray-700 dark:prose-p:text-gray-300 prose-p:leading-relaxed
                        prose-a:text-primary prose-a:font-bold hover:prose-a:text-cyan-500 prose-a:no-underline hover:prose-a:underline
                        prose-blockquote:border-l-4 prose-blockquote:border-primary prose-blockquote:bg-white dark:prose-blockquote:bg-gray-800 prose-blockquote:py-4 prose-blockquote:px-6 prose-blockquote:rounded-r-xl prose-blockquote:shadow-sm prose-blockquote:not-italic
                        prose-img:rounded-2xl prose-img:shadow-lg prose-img:my-10
                        prose-strong:text-gray-900 dark:prose-strong:text-white
                        prose-code:text-pink-600 dark:prose-code:text-pink-400 prose-code:bg-gray-100 dark:prose-code:bg-gray-800 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:font-mono
                        prose-li:marker:text-primary"
                        dangerouslySetInnerHTML={{ __html: article.content }}
                    />
                </div>

                {/* 3.5 Contact CTA (WhatsApp) */}
                <div className="max-w-3xl mx-auto mt-16 px-4 sm:px-6 lg:px-8">
                    <div className="bg-gradient-to-br from-primary to-cyan-500 p-8 md:p-10 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.15)] border border-white/10 text-center text-white relative overflow-hidden group">
                        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.05] mix-blend-overlay"></div>
                        <div className="relative z-10">
                            <h3 className="font-extrabold text-2xl mb-3 tracking-tight">¿Te apasiona este tema?</h3>
                            <p className="text-[15px] opacity-90 mb-8 leading-relaxed font-medium text-balance max-w-xl mx-auto">
                                Transformamos el conocimiento de <span className="font-bold underline decoration-white/30 decoration-2 underline-offset-4">"{article.title}"</span> en soluciones rentables para tu negocio. Escríbenos directamente y empecemos.
                            </p>
                            <BlogContactButton postTitle={article.title} />
                        </div>
                    </div>
                </div>

                {/* 4. Related Articles Section */}
                <section className="mt-24 pt-16 pb-8 bg-white dark:bg-gray-800/50 border-t border-gray-100 dark:border-gray-800">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex items-center justify-between mb-10">
                            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                                Artículos Relacionados
                            </h2>
                            <Link href="/blog" className="text-primary hover:text-cyan-500 font-bold flex items-center gap-2 transition-colors">
                                Ver todos <FaArrowRight />
                            </Link>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {relatedArticles.map((related) => (
                                <Link key={related.id} href={`/blog/${related.slug}`} className="group">
                                    <div className="bg-gray-50 dark:bg-gray-800 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700 h-full flex flex-col">
                                        <div className="aspect-[16/9] overflow-hidden relative">
                                            {related.featuredImage ? (
                                                <img
                                                    src={related.featuredImage}
                                                    alt={related.title}
                                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                                />
                                            ) : (
                                                <div className="w-full h-full bg-gray-200 dark:bg-gray-700" />
                                            )}
                                        </div>
                                        <div className="p-6 flex-1 flex flex-col">
                                            <p className="text-xs font-bold text-primary uppercase tracking-wider mb-2">
                                                {new Date(related.publishedAt || related.createdAt).toLocaleDateString()}
                                            </p>
                                            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                                                {related.title}
                                            </h3>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            </article>
        </div>
    );
}
