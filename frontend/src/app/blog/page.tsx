'use client';

import { useEffect, useState } from 'react';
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
}

const ITEMS_PER_PAGE = 6;

export default function BlogIndexPage() {
    const [articles, setArticles] = useState<Article[]>([]);
    const [loading, setLoading] = useState(true);
    const [offset, setOffset] = useState(0);
    const [hasMore, setHasMore] = useState(true);
    const [isLoadingMore, setIsLoadingMore] = useState(false);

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

    return (
        <div className="bg-gray-50 dark:bg-midnight-blue min-h-screen">

            {/* New Hero Section based on Reference - BRAND COLORS APPLIED */}
            <div className="pt-32 pb-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">

                {/* 1. Brand Card */}
                <div className="bg-white dark:bg-gray-800 border-2 border-gray-900 dark:border-gray-600 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-center md:justify-between relative overflow-hidden shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)]">

                    {/* Abstract Shapes (Left) */}
                    <div className="relative w-48 h-48 md:w-64 md:h-64 flex-shrink-0 mb-8 md:mb-0 md:mr-12">
                        {/* Brand Gradient: Cyan to Blue */}
                        <div className="absolute inset-0 bg-gradient-to-br from-cyan-300 to-blue-300 rounded-full blur-xl opacity-70 animate-pulse" />
                        {/* Brand Gradient: Primary (Sky Blue) to Cyan */}
                        <div className="relative z-10 w-full h-full bg-gradient-to-tr from-primary to-cyan-500 rounded-full shadow-inner flex items-center justify-center">
                            {/* Decorative Arrow */}
                            <svg className="w-24 h-24 text-white transform rotate-45" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                        </div>
                    </div>

                    {/* Text Content (Right/Center) */}
                    <div className="text-center md:text-left flex-1 md:pl-10">
                        <h1 className="text-6xl md:text-8xl font-black text-gray-900 dark:text-white tracking-tighter mb-4">
                            Blog
                        </h1>
                        <p className="text-xl md:text-2xl font-medium text-gray-600 dark:text-gray-300 max-w-lg">
                            Construye tu futuro digital con <span className="text-primary font-bold">D-Software</span>.
                            <br />Consejos, tutoriales y tecnología.
                        </p>
                    </div>
                </div>

                {/* 2. Search Banner (Gradient) - BRAND COLORS & HIGH CONTRAST UX */}
                <div className="bg-gradient-to-r from-gray-900 via-blue-900 to-primary rounded-3xl p-10 md:p-16 text-center shadow-lg relative overflow-hidden group">
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
                    <div className="relative z-10">
                        <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-8 drop-shadow-md tracking-tight">
                            ¿Qué te gustaría saber sobre tecnología hoy?
                        </h2>

                        <div className="max-w-3xl mx-auto relative group-hover:scale-[1.01] transition-transform duration-300">
                            {/* Input with high contrast: Semi-transparent white background, White Text via placeholder */}
                            <input
                                type="text"
                                placeholder="Buscar artículos, tutoriales, noticias..."
                                className="w-full py-5 pl-10 pr-20 rounded-full text-lg text-white bg-white/10 backdrop-blur-md placeholder-gray-200 border-2 border-white/20 focus:border-sky-400 focus:bg-white/20 focus:outline-none focus:ring-4 focus:ring-sky-400/30 shadow-2xl transition-all"
                            />
                            <button className="absolute right-3 top-3 bottom-3 bg-white hover:bg-gray-100 text-primary p-3 rounded-full transition-colors flex items-center justify-center w-12 h-12 shadow-lg hover:shadow-xl hover:scale-105 transform duration-200">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>

            </div>

            <div className="pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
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
                                        {articles.map((article, index) => {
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
                                                    transition={{ duration: 0.3, delay: index * 0.05 }}
                                                    className="h-full"
                                                >
                                                    <Link href={`/blog/${article.slug}`} className="group h-full block">
                                                        <article className="h-full flex flex-col bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700">
                                                            {/* Image Container with Badge */}
                                                            <div className="relative h-56 overflow-hidden">
                                                                {article.featuredImage ? (
                                                                    <img
                                                                        src={article.featuredImage}
                                                                        alt={article.title}
                                                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                                                    />
                                                                ) : (
                                                                    <div className="w-full h-full bg-gray-200 dark:bg-gray-700" />
                                                                )}

                                                                {/* Date Badge - Positioned Absolute Over Image */}
                                                                <div className="absolute top-4 left-4 flex flex-col items-center bg-white dark:bg-gray-900 shadow-md rounded overflow-hidden min-w-[3.5rem] group-hover:translate-y-1 transition-transform">
                                                                    <span className="bg-primary text-white text-[10px] font-bold py-1 px-2 w-full text-center uppercase tracking-widest">
                                                                        {monthDisplay}
                                                                    </span>
                                                                    <span className="text-gray-900 dark:text-white text-xl font-bold py-2">
                                                                        {day}
                                                                    </span>
                                                                </div>

                                                                {/* Overlay */}
                                                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                                                            </div>

                                                            {/* Content */}
                                                            <div className="p-6 flex-1 flex flex-col">
                                                                <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-3 group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                                                                    {article.title}
                                                                </h2>

                                                                {/* Metadata Line */}
                                                                <div className="flex items-center space-x-4 mb-4 text-xs text-gray-400 font-medium uppercase tracking-wide">
                                                                    <div className="flex items-center hover:text-primary transition-colors">
                                                                        <FaUser className="mr-1.5" /> D-Soft
                                                                    </div>
                                                                    <div className="flex items-center hover:text-primary transition-colors">
                                                                        <FaCommentDots className="mr-1.5" /> 0 Comentarios
                                                                    </div>
                                                                </div>

                                                                <p className="text-gray-600 dark:text-gray-300 text-sm mb-6 line-clamp-3 flex-1 leading-relaxed">
                                                                    {article.excerpt}
                                                                </p>

                                                                <div className="mt-auto pt-4 border-t border-gray-100 dark:border-gray-700">
                                                                    <span className="inline-flex items-center text-xs font-bold text-gray-900 dark:text-white group-hover:text-primary transition-colors uppercase tracking-widest">
                                                                        Leer Más
                                                                    </span>
                                                                </div>
                                                            </div>
                                                        </article>
                                                    </Link>
                                                </motion.div>
                                            );
                                        })}
                                    </AnimatePresence>
                                </div>

                                {hasMore && !isLoadingMore && (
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
                        <BlogSidebar />
                    </aside>

                </div>
            </div>
        </div>
    );
}
