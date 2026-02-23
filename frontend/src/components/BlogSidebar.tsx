'use client';

import { useState } from 'react';
import { FaSearch, FaChevronRight, FaRegClock } from 'react-icons/fa';
import Link from 'next/link';

interface BlogSidebarProps {
    searchTerm?: string;
    setSearchTerm?: (term: string) => void;
    categories?: { name: string; count: number }[];
    selectedCategory?: string | null;
    setSelectedCategory?: (category: string | null) => void;
    recentPosts?: {
        id: number;
        title: string;
        slug: string;
        date: string;
        image: string;
    }[];
}

export default function BlogSidebar({
    searchTerm: externalSearchTerm,
    setSearchTerm: setExternalSearchTerm,
    categories = [],
    selectedCategory = null,
    setSelectedCategory,
    recentPosts = []
}: BlogSidebarProps = {}) {
    // Fallback local state if props aren't provided
    const [localSearchTerm, setLocalSearchTerm] = useState('');

    // Use external state if available, otherwise local
    const currentSearchTerm = externalSearchTerm !== undefined ? externalSearchTerm : localSearchTerm;

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        if (setExternalSearchTerm) {
            setExternalSearchTerm(value);
        } else {
            setLocalSearchTerm(value);
        }
    };

    return (
        <aside className="space-y-10">
            {/* Search Box */}
            <div className="bg-white dark:bg-gray-900/80 p-7 rounded-2xl shadow-[0_4px_20px_rgb(0,0,0,0.03)] dark:shadow-[0_4px_20px_rgb(0,0,0,0.2)] hover:shadow-[0_12px_30px_rgb(0,0,0,0.08)] dark:hover:shadow-[0_12px_30px_rgb(0,0,0,0.4)] transition-all duration-300 ease-out border border-gray-100 dark:border-gray-800">
                <h3 className="text-lg tracking-tight font-extrabold text-gray-900 dark:text-white mb-5 border-b-[3px] border-primary inline-block pb-1.5">Búsqueda</h3>
                <div className="relative group">
                    <input
                        type="text"
                        placeholder="Buscar..."
                        value={currentSearchTerm}
                        onChange={handleSearchChange}
                        className="w-full pl-4 pr-10 py-3 bg-gray-50 hover:bg-white dark:bg-gray-800/50 dark:hover:bg-gray-800 border border-gray-200 dark:border-gray-700/80 hover:border-gray-300 dark:hover:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 ease-out dark:text-white shadow-inner focus:shadow-md"
                    />
                    <FaSearch className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-hover:text-primary transition-colors duration-200" />
                </div>
            </div>

            {/* Categories */}
            <div className="bg-white dark:bg-gray-900/80 p-7 rounded-2xl shadow-[0_4px_20px_rgb(0,0,0,0.03)] dark:shadow-[0_4px_20px_rgb(0,0,0,0.2)] hover:shadow-[0_12px_30px_rgb(0,0,0,0.08)] dark:hover:shadow-[0_12px_30px_rgb(0,0,0,0.4)] transition-all duration-300 ease-out border border-gray-100 dark:border-gray-800">
                <h3 className="text-lg tracking-tight font-extrabold text-gray-900 dark:text-white mb-4 border-b-[3px] border-primary inline-block pb-1.5">Categorías</h3>
                <ul className="space-y-1.5">
                    {/* "Todas" Option */}
                    <li>
                        <button
                            onClick={(e) => {
                                e.preventDefault();
                                if (setSelectedCategory) setSelectedCategory(null);
                            }}
                            className={`w-full flex justify-between items-center px-2 py-2.5 rounded-lg text-[14.5px] transition-all duration-200 ease-out group ${selectedCategory === null
                                ? 'text-primary font-bold bg-primary/5 dark:bg-primary/10'
                                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-800/50'
                                }`}
                        >
                            <span className="flex items-center">
                                <FaChevronRight className={`mr-2 text-[10px] text-primary transition-all duration-200 ease-out ${selectedCategory === null ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0'}`} />
                                <span className="group-hover:translate-x-1 transition-transform duration-200 ease-out">Todas</span>
                            </span>
                        </button>
                    </li>

                    {categories.map((cat, idx) => {
                        const isSelected = selectedCategory === cat.name;
                        return (
                            <li key={idx}>
                                <button
                                    onClick={(e) => {
                                        e.preventDefault();
                                        if (setSelectedCategory) setSelectedCategory(cat.name);
                                    }}
                                    className={`w-full flex justify-between items-center px-2 py-2.5 rounded-lg text-[14.5px] transition-all duration-200 ease-out group ${isSelected
                                        ? 'text-primary font-bold bg-primary/5 dark:bg-primary/10'
                                        : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-800/50'
                                        }`}
                                >
                                    <span className="flex items-center">
                                        <FaChevronRight className={`mr-2 text-[10px] text-primary transition-all duration-200 ease-out ${isSelected ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0'}`} />
                                        <span className="group-hover:translate-x-1 transition-transform duration-200 ease-out">{cat.name}</span>
                                    </span>
                                    <span className={`text-xs px-2.5 py-1 rounded-full font-medium transition-colors duration-200 ${isSelected
                                        ? 'bg-primary text-white'
                                        : 'bg-gray-100 dark:bg-gray-800/80 text-gray-500 group-hover:bg-primary/10 group-hover:text-primary'
                                        }`}>
                                        {cat.count}
                                    </span>
                                </button>
                            </li>
                        );
                    })}
                </ul>
            </div>

            {/* Recent Posts */}
            <div className="bg-white dark:bg-gray-900/80 p-7 rounded-2xl shadow-[0_4px_20px_rgb(0,0,0,0.03)] dark:shadow-[0_4px_20px_rgb(0,0,0,0.2)] hover:shadow-[0_12px_30px_rgb(0,0,0,0.08)] dark:hover:shadow-[0_12px_30px_rgb(0,0,0,0.4)] transition-all duration-300 ease-out border border-gray-100 dark:border-gray-800">
                <h3 className="text-lg tracking-tight font-extrabold text-gray-900 dark:text-white mb-5 border-b-[3px] border-primary inline-block pb-1.5">Recientes</h3>
                <div className="space-y-5">
                    {recentPosts.map((post) => (
                        <a key={post.id} href={`/blog/${post.slug}`} className="flex space-x-4 group cursor-pointer p-2 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors duration-200 ease-out">
                            <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 relative">
                                <div className="absolute inset-0 bg-gray-200 dark:bg-gray-800">
                                    {post.image ? (
                                        <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[400ms] ease-out" />
                                    ) : (
                                        <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-800 group-hover:scale-110 transition-transform duration-[400ms] ease-out" />
                                    )}
                                </div>
                            </div>
                            <div className="flex flex-col justify-center flex-1">
                                <h4 className="text-[14.5px] font-bold text-gray-900 dark:text-white group-hover:text-primary transition-colors duration-200 line-clamp-2 leading-snug mb-1.5">
                                    {post.title}
                                </h4>
                                <div className="flex items-center text-[11.5px] font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                                    <FaRegClock className="mr-1.5 opacity-70" />
                                    {post.date}
                                </div>
                            </div>
                        </a>
                    ))}
                </div>
            </div>

            {/* Ad Placeholder */}
            <div className="bg-gradient-to-br from-primary to-cyan-500 p-8 md:p-10 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.15)] border border-white/10 text-center text-white relative overflow-hidden group">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.05] mix-blend-overlay"></div>
                <div className="relative z-10">
                    <h3 className="font-extrabold text-2xl mb-3 tracking-tight">D-Software</h3>
                    <p className="text-[15px] opacity-90 mb-8 leading-relaxed font-medium">Transformamos tus ideas en soluciones digitales.</p>
                    <Link href="/#contact" className="bg-white text-gray-900 px-8 py-3.5 rounded-xl font-bold text-[14px] shadow-sm hover:shadow-lg hover:bg-gray-50 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/50 w-full sm:w-auto inline-block">
                        Contáctanos
                    </Link>
                </div>
            </div>
        </aside>
    );
}
