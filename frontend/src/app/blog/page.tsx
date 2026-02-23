'use client';

import { useEffect, useState, useMemo } from 'react';
import Link from 'next/link';
import api from '@/lib/api';
import BlogSidebar from '@/components/BlogSidebar';
import { motion, AnimatePresence } from 'framer-motion';
import { FaUser, FaCommentDots } from 'react-icons/fa';

interface Article {
    id: number;
    title: string;
    slug: string;
    excerpt: string;
    featuredImage: string;
    publishedAt: string | null;
    createdAt: string;
    categoryData?: {
        name: string;
    };
}

const ITEMS_PER_PAGE = 6;

export default function BlogIndexPage() {
    const [articles, setArticles] = useState<Article[]>([]);
    const [loading, setLoading] = useState(true);
    const [offset, setOffset] = useState(0);
    const [hasMore, setHasMore] = useState(true);
    const [isLoadingMore, setIsLoadingMore] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

    const fetchArticles = async (currentOffset: number) => {
        try {
            // Updated query: status=published
            const res = await api.get(`/articles?status=published&limit=${ITEMS_PER_PAGE}&offset=${currentOffset}`);
            const newArticles = res.data;

            if (newArticles.length < ITEMS_PER_PAGE) {
                setHasMore(false);
            }

            setArticles(prev => currentOffset === 0 ? newArticles : [...prev, ...newArticles]);
            setOffset(currentOffset + ITEMS_PER_PAGE);
        } catch (error) {
            console.error('Failed to load articles', error);
        } finally {
            setLoading(false);
            setIsLoadingMore(false);
        }
    };

    useEffect(() => {
        fetchArticles(0);
    }, []);

    const handleLoadMore = () => {
        setIsLoadingMore(true);
        fetchArticles(offset);
    };

    // Helper para normalizar texto (quitar acentos/diacríticos y pasar a minúsculas)
    const normalizeText = (text: string) => {
        if (!text) return '';
        return text
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLowerCase()
            .trim();
    };

    // Computar categorías dinámicas
    const computedCategories = useMemo(() => {
        const counts: Record<string, number> = {};
        articles.forEach(article => {
            const catName = article.categoryData?.name;
            if (catName) {
                counts[catName] = (counts[catName] || 0) + 1;
            }
        });

        return Object.entries(counts)
            .map(([name, count]) => ({ name, count }))
            .sort((a, b) => b.count - a.count); // Ordenar por cantidad (opcional)
    }, [articles]);

    const filteredArticles = useMemo(() => {
        return articles.filter(article => {
            // Filtrado por categoría exacta
            const matchesCategory = selectedCategory
                ? article.categoryData?.name === selectedCategory
                : true;

            // Filtrado por término de búsqueda (título y extracto)
            const normalizedTerm = normalizeText(searchTerm);
            const matchesSearch = normalizedTerm === ''
                || normalizeText(article.title).includes(normalizedTerm)
                || normalizeText(article.excerpt).includes(normalizedTerm);

            return matchesCategory && matchesSearch;
        });
    }, [articles, searchTerm, selectedCategory]);

    // Computar "Artículos Recientes"
    const computedRecentPosts = useMemo(() => {
        return [...articles]
            .sort((a, b) => {
                const dateA = new Date(a.publishedAt || a.createdAt).getTime();
                const dateB = new Date(b.publishedAt || b.createdAt).getTime();
                return dateB - dateA; // DESC
            })
            .slice(0, 4)
            .map(article => {
                const dateObj = new Date(article.publishedAt || article.createdAt);
                const formattedDate = new Intl.DateTimeFormat('es-ES', {
                    day: '2-digit',
                    month: 'short',
                    year: 'numeric'
                }).format(dateObj);

                return {
                    id: article.id,
                    title: article.title,
                    slug: article.slug,
                    date: formattedDate,
                    image: article.featuredImage || ''
                };
            });
    }, [articles]);

    return (
        <div className="bg-gray-50 dark:bg-midnight-blue min-h-screen">

            {/* New Hero Section based on Reference - BRAND COLORS APPLIED */}
            <div className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">

                {/* 1. Brand Card - SaaS Minimalist Look */}
                <div className="bg-white dark:bg-gray-900 border border-gray-100/50 dark:border-gray-800/50 rounded-2xl p-10 md:p-16 flex flex-col md:flex-row items-center justify-center md:justify-between relative overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)]">

                    {/* Abstract Shapes (Left) */}
                    <div className="relative w-40 h-40 md:w-48 md:h-48 flex-shrink-0 mb-10 md:mb-0 md:mr-16 group/hero-shape">
                        {/* Softened Brand Gradient Blur - Ethereal */}
                        <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 to-blue-500/20 rounded-full blur-[4rem] mix-blend-screen group-hover/hero-shape:scale-105 transition-all duration-300 ease-out" />
                        {/* Brand Gradient: Primary (Sky Blue) to Cyan */}
                        <div className="relative z-10 w-full h-full bg-gradient-to-tr from-primary/90 to-cyan-400/90 rounded-full flex items-center justify-center backdrop-blur-md transition-transform duration-300 ease-out group-hover/hero-shape:scale-[1.02]">
                            {/* Decorative Arrow */}
                            <svg className="w-16 h-16 text-white transform rotate-45 stroke-[2]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                        </div>
                    </div>

                    {/* Text Content (Right/Center) */}
                    <div className="text-center md:text-left flex-1 md:pl-4">
                        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-5 leading-[1.1]">
                            Blog
                        </h1>
                        <p className="text-[1.15rem] md:text-[1.25rem] font-medium text-gray-500 dark:text-gray-400 max-w-lg leading-relaxed text-balance mx-auto md:mx-0">
                            Construye tu futuro digital con <span className="text-gray-900 dark:text-gray-200 font-bold">D-Software</span>.
                            <br />Consejos, tutoriales y tecnología.
                        </p>
                    </div>
                </div>

                {/* 2. Search Banner (Gradient) - BRAND COLORS & HIGH CONTRAST UX */}
                <div className="bg-gradient-to-r from-gray-900 via-blue-900 to-primary rounded-2xl p-12 lg:p-16 text-center shadow-[0_8px_30px_rgb(0,0,0,0.15)] border border-white/10 relative overflow-hidden group">
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03] mix-blend-overlay"></div>
                    <div className="relative z-10">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-8 tracking-tight text-balance leading-tight">
                            ¿Qué te gustaría saber sobre tecnología hoy?
                        </h2>

                        <div className="max-w-2xl mx-auto relative group-hover:scale-[1.01] transition-transform duration-300 ease-out">
                            {/* Input with high contrast: Semi-transparent white background, White Text via placeholder */}
                            <input
                                type="text"
                                placeholder="Buscar artículos, tutoriales, noticias..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full h-14 pl-8 pr-16 rounded-2xl text-[1rem] text-white bg-white/10 backdrop-blur-md placeholder-white/60 border border-white/20 hover:bg-white/15 focus:border-white/50 focus:bg-white/20 focus:outline-none focus:ring-4 focus:ring-white/20 shadow-inner transition-all duration-300 ease-out font-medium"
                            />
                            <button className="absolute right-2 top-2 bottom-2 bg-white text-gray-900 rounded-xl transition-all duration-300 ease-out flex items-center justify-center w-10 shadow-sm hover:shadow-md hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-blue-900">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>

            </div>

            {/* Slightly more breathing room before the grid content */}
            <div className="pt-8 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

                    {/* Main Content (Articles) */}
                    <div className="lg:col-span-2">
                        {loading ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {[...Array(6)].map((_, i) => (
                                    <div key={i} className="bg-white dark:bg-gray-800 rounded-lg h-96 animate-pulse shadow-sm"></div>
                                ))}
                            </div>
                        ) : (
                            <>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <AnimatePresence mode="popLayout">
                                        {filteredArticles.length > 0 ? (
                                            filteredArticles.map((article, index) => {
                                                const date = new Date(article.publishedAt || article.createdAt);
                                                const day = date.getDate();
                                                const month = date.toLocaleString('es-ES', { month: 'short' }).toUpperCase();

                                                // Fallback for month if locale fails or to ensure 3 letters
                                                const monthDisplay = month.replace('.', '').substring(0, 3);

                                                return (
                                                    <motion.div
                                                        key={article.id}
                                                        initial={{ opacity: 0, y: 20 }}
                                                        animate={{ opacity: 1, y: 0 }}
                                                        transition={{ duration: 0.3, delay: index * 0.05, ease: "easeOut" }}
                                                        className="h-full flex"
                                                    >
                                                        <Link href={`/blog/${article.slug}`} className="group h-full w-full block outline-none rounded-2xl focus-visible:ring-4 focus-visible:ring-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-50 dark:focus-visible:ring-offset-midnight-blue transition-all duration-300">
                                                            {/* Modern SaaS Card: Ultra-smooth hover, identical heights, minimal shadows */}
                                                            <article className="h-full flex flex-col bg-white dark:bg-gray-900/80 rounded-2xl overflow-hidden shadow-[0_4px_20px_rgb(0,0,0,0.03)] dark:shadow-[0_4px_20px_rgb(0,0,0,0.2)] hover:shadow-[0_12px_30px_rgb(0,0,0,0.08)] dark:hover:shadow-[0_12px_30px_rgb(0,0,0,0.4)] transition-all duration-300 ease-out border border-gray-100 dark:border-gray-800 hover:-translate-y-1.5">
                                                                {/* Image Container with Badge */}
                                                                <div className="relative h-56 overflow-hidden bg-gray-50 dark:bg-gray-900">
                                                                    {article.featuredImage ? (
                                                                        <img
                                                                            src={article.featuredImage}
                                                                            alt={article.title}
                                                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                                                                        />
                                                                    ) : (
                                                                        <div className="w-full h-full bg-gray-100 dark:bg-gray-800" />
                                                                    )}

                                                                    {/* Date Badge - Minimalist SaaS Date Badge */}
                                                                    <div className="absolute top-4 left-4 flex flex-col items-center bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-sm rounded-xl overflow-hidden min-w-[3.5rem] border border-gray-100/50 dark:border-gray-700/50 group-hover:-translate-y-0.5 transition-transform duration-300 ease-out">
                                                                        <span className="bg-primary/90 text-white text-[9px] font-bold py-1.5 px-3 w-full text-center uppercase tracking-widest leading-none">
                                                                            {monthDisplay}
                                                                        </span>
                                                                        <span className="text-gray-900 dark:text-gray-100 text-[1.1rem] font-bold py-2 leading-none">
                                                                            {day}
                                                                        </span>
                                                                    </div>

                                                                    {/* Overlay gradient for better text contrast if we had text over image */}
                                                                    <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/10 to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-out" />
                                                                </div>

                                                                {/* Content */}
                                                                <div className="p-6 md:p-8 flex-1 flex flex-col">
                                                                    <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-primary dark:group-hover:text-cyan-400 transition-colors duration-300 ease-out line-clamp-2 leading-snug tracking-tight">
                                                                        {article.title}
                                                                    </h2>

                                                                    {/* Metadata Line */}
                                                                    <div className="flex items-center space-x-4 mb-4 text-[13px] text-gray-400 dark:text-gray-500 font-semibold tracking-wide uppercase">
                                                                        <div className="flex items-center">
                                                                            <FaUser className="mr-1.5 opacity-70" /> D-SOFTWARE
                                                                        </div>
                                                                    </div>

                                                                    <p className="text-gray-600 dark:text-gray-400 text-[15px] line-clamp-3 mb-6 flex-1 leading-relaxed font-medium">
                                                                        {article.excerpt}
                                                                    </p>

                                                                    <div className="mt-auto pt-5 border-t border-gray-100 dark:border-gray-800/80">
                                                                        <span className="inline-flex items-center text-[14px] font-bold text-primary dark:text-cyan-400 group-hover:text-accent dark:group-hover:text-cyan-300 transition-colors duration-300 ease-out">
                                                                            Leer Más
                                                                            <svg className="w-4 h-4 ml-1.5 transform group-hover:translate-x-1 transition-transform duration-300 ease-out" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                                                            </svg>
                                                                        </span>
                                                                    </div>
                                                                </div>
                                                            </article>
                                                        </Link>
                                                    </motion.div>
                                                );
                                            })
                                        ) : (
                                            <motion.div
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                className="col-span-1 md:col-span-2 text-center py-20"
                                            >
                                                <p className="text-xl text-gray-500 dark:text-gray-400 font-medium">No se encontraron artículos</p>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>

                                {hasMore && !isLoadingMore && !searchTerm && (
                                    <div className="mt-16 text-center">
                                        <button
                                            onClick={handleLoadMore}
                                            className="px-10 py-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-white font-bold rounded-full shadow-md hover:shadow-lg border border-gray-200 dark:border-gray-700 hover:border-primary transition-all duration-300 uppercase text-xs tracking-widest"
                                        >
                                            Cargar Más
                                        </button>
                                    </div>
                                )}

                                {isLoadingMore && (
                                    <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
                                        {[...Array(2)].map((_, i) => (
                                            <div key={`loading-${i}`} className="bg-gray-100 dark:bg-gray-800 rounded-lg h-96 animate-pulse"></div>
                                        ))}
                                    </div>
                                )}
                            </>
                        )}
                    </div>

                    {/* Sidebar */}
                    <aside className="lg:col-span-1">
                        <BlogSidebar
                            searchTerm={searchTerm}
                            setSearchTerm={setSearchTerm}
                            categories={computedCategories}
                            selectedCategory={selectedCategory}
                            setSelectedCategory={setSelectedCategory}
                            recentPosts={computedRecentPosts}
                        />
                    </aside>

                </div>
            </div>
        </div>
    );
}
