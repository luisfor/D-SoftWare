'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import { FaBars, FaTimes, FaTachometerAlt, FaUsers, FaNewspaper, FaSignOutAlt } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';

export default function Sidebar() {
    const pathname = usePathname();
    const { user } = useAuth();
    const router = useRouter();
    const [isOpen, setIsOpen] = useState(false);

    const menuItems = [
        { name: 'Dashboard', href: '/admin/dashboard', icon: <FaTachometerAlt /> },
        ...(user?.role === 'admin' || user?.email === 'lcanedo12@gmail.com' ? [{ name: 'Usuarios', href: '/admin/users', icon: <FaUsers /> }] : []),
        { name: 'Blog', href: '/admin/dashboard', icon: <FaNewspaper /> }, // Adjust href if /admin/articles exists later
    ];

    const { logout } = useAuth();

    const handleLogoutClick = () => {
        logout();
    };

    const toggleSidebar = () => setIsOpen(!isOpen);

    const handleLinkClick = () => {
        if (window.innerWidth < 768) {
            setIsOpen(false);
        }
    };

    return (
        <>
            {/* Mobile Header */}
            <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between px-4 z-40">
                <span className="font-bold text-xl text-primary">D-Software Admin</span>
                <button onClick={toggleSidebar} className="text-gray-600 dark:text-gray-300 p-2">
                    {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
                </button>
            </div>

            {/* Backdrop for Mobile */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsOpen(false)}
                        className="md:hidden fixed inset-0 bg-black/50 z-30 backdrop-blur-sm top-16"
                    />
                )}
            </AnimatePresence>

            {/* Sidebar Container */}
            <motion.aside
                initial={false}
                animate={{ x: isOpen ? 0 : '-100%' }}
                // Desktop: always visible (x: 0), Mobile: controlled by isOpen
                // We use CSS classes for desktop visibility override
                className={`fixed md:sticky top-0 left-0 z-40 h-screen w-64 bg-white dark:bg-gray-900 transition-transform duration-300 ease-in-out md:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}
                style={{ top: isOpen ? '4rem' : '0' }} // Adjust top for mobile header
            >
                <div className="p-6">
                    <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-cyan-500 hidden md:block mb-8">
                        D-Software
                    </h1>

                    <nav className="space-y-2">
                        {menuItems.map((item) => {
                            const isActive = pathname === item.href || (item.href !== '/admin/dashboard' && pathname.startsWith(item.href));
                            return (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    onClick={handleLinkClick}
                                    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${isActive
                                        ? 'bg-primary/10 text-primary dark:bg-primary/20 dark:text-cyan-400'
                                        : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white'
                                        }`}
                                >
                                    <span className="text-lg">{item.icon}</span>
                                    {item.name}
                                </Link>
                            );
                        })}
                    </nav>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-100 dark:border-gray-800">
                    <button
                        onClick={handleLogoutClick}
                        className="flex items-center justify-center gap-2 w-full px-3 py-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-lg transition-all text-xs font-bold uppercase tracking-wide"
                    >
                        <FaSignOutAlt />
                        Cerrar Sesión
                    </button>
                </div>
            </motion.aside>
        </>
    );
}
