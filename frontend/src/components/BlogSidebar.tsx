'use client';

import { useState } from 'react';
import { FaSearch, FaChevronRight, FaRegClock } from 'react-icons/fa';

export default function BlogSidebar() {
    const [searchTerm, setSearchTerm] = useState('');

    const categories = [
        { name: 'Desarrollo Web', count: 12 },
        { name: 'Tecnología', count: 8 },
        { name: 'Tutoriales', count: 5 },
        { name: 'Noticias', count: 3 },
    ];

    const recentPosts = [
        { id: 1, title: 'El Futuro de Next.js 14', date: '15 Oct, 2023', image: '/uploads/nextjs-14.jpg' },
        { id: 2, title: 'Optimización de Motores de Búsqueda', date: '12 Oct, 2023', image: '/uploads/seo.jpg' },
        { id: 3, title: 'Seguridad en Aplicaciones Web', date: '08 Oct, 2023', image: '/uploads/security.jpg' },
    ];

    return (
        <aside className="space-y-8">
            {/* Search Box */}
            <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 border-b-2 border-primary inline-block pb-1">Búsqueda</h3>
                <div className="relative">
                    <input
                        type="text"
                        placeholder="Buscar..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-4 pr-10 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all dark:text-white"
                    />
                    <FaSearch className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                </div>
            </div>

            {/* Categories */}
            <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 border-b-2 border-primary inline-block pb-1">Categorías</h3>
                <ul className="space-y-3">
                    {categories.map((cat, idx) => (
                        <li key={idx}>
                            <a href="#" className="flex justify-between items-center text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors group">
                                <span className="flex items-center">
                                    <FaChevronRight className="mr-2 text-xs text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                                    {cat.name}
                                </span>
                                <span className="bg-gray-100 dark:bg-gray-800 text-xs px-2 py-1 rounded-full text-gray-500 group-hover:bg-primary group-hover:text-white transition-colors">{cat.count}</span>
                            </a>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Recent Posts */}
            <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6 border-b-2 border-primary inline-block pb-1">Recientes</h3>
                <div className="space-y-6">
                    {recentPosts.map((post) => (
                        <div key={post.id} className="flex space-x-4 group cursor-pointer">
                            <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                                <div className="w-full h-full bg-gray-200 dark:bg-gray-800">
                                    {/* Placeholder for now if image empty */}
                                    <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-800" />
                                </div>
                            </div>
                            <div>
                                <h4 className="text-sm font-bold text-gray-900 dark:text-white group-hover:text-primary transition-colors line-clamp-2 leading-snug mb-2">
                                    {post.title}
                                </h4>
                                <div className="flex items-center text-xs text-gray-500 dark:text-gray-400">
                                    <FaRegClock className="mr-1" />
                                    {post.date}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Ad Placeholder */}
            <div className="bg-gradient-to-br from-primary to-cyan-500 p-8 rounded-2xl shadow-lg text-center text-white">
                <h3 className="font-bold text-2xl mb-2">D-Software</h3>
                <p className="text-sm opacity-90 mb-6">Transformamos tus ideas en soluciones digitales.</p>
                <button className="bg-white text-primary px-6 py-2 rounded-full font-bold text-sm hover:shadow-lg hover:scale-105 transition-all">
                    Contáctanos
                </button>
            </div>
        </aside>
    );
}
