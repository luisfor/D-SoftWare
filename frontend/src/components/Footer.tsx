'use client';

import Link from 'next/link';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';
import { useAuth } from '@/context/AuthContext';

export default function Footer() {
    const { isAuthenticated } = useAuth();
    return (
        <footer className="bg-gray-50 dark:bg-black pt-20 pb-10 border-t border-gray-200 dark:border-gray-900">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand */}
                    <div className="space-y-6">
                        <Link href="/" className="block">
                            <span className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                                D-Software
                            </span>
                        </Link>
                        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                            Impulsando el futuro digital con soluciones de software robustas, seguras y escalables.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="w-10 h-10 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center text-gray-500 hover:text-primary hover:bg-gray-50 dark:hover:bg-gray-700 transition-all shadow-sm">
                                <FaFacebook />
                            </a>
                            <a href="#" className="w-10 h-10 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center text-gray-500 hover:text-primary hover:bg-gray-50 dark:hover:bg-gray-700 transition-all shadow-sm">
                                <FaTwitter />
                            </a>
                            <a href="#" className="w-10 h-10 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center text-gray-500 hover:text-primary hover:bg-gray-50 dark:hover:bg-gray-700 transition-all shadow-sm">
                                <FaInstagram />
                            </a>
                            <a href="#" className="w-10 h-10 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center text-gray-500 hover:text-primary hover:bg-gray-50 dark:hover:bg-gray-700 transition-all shadow-sm">
                                <FaLinkedin />
                            </a>
                        </div>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Servicios</h4>
                        <ul className="space-y-4">
                            <li><Link href="#services" className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">Desarrollo Web</Link></li>
                            <li><Link href="#services" className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">Apps Móviles</Link></li>
                            <li><Link href="#services" className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">Cloud Computing</Link></li>
                            <li><Link href="#services" className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">Ciberseguridad</Link></li>
                            <li><Link href="#services" className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">Consultoría IT</Link></li>
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Empresa</h4>
                        <ul className="space-y-4">
                            <li><Link href="#" className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">Nosotros</Link></li>
                            <li><Link href="#" className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">Equipo</Link></li>
                            <li><Link href="#" className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">Carreras</Link></li>
                            <li><Link href="#blog" className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">Blog</Link></li>
                            <li><Link href="#contact" className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">Contacto</Link></li>
                        </ul>
                    </div>

                    {/* Legal & Language */}
                    <div>
                        <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Legal</h4>
                        <ul className="space-y-4 mb-8">
                            <li><Link href="#" className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">Términos de Uso</Link></li>
                            <li><Link href="#" className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">Política de Privacidad</Link></li>
                            <li><Link href="#" className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">Cookies</Link></li>
                        </ul>

                        <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-4 uppercase tracking-wider">Idioma / Language</h4>
                        <div className="flex items-center space-x-2">
                            <button className="px-3 py-1 rounded-md bg-primary text-white text-xs font-bold">ES</button>
                            <button className="px-3 py-1 rounded-md bg-gray-200 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:text-primary text-xs font-bold transition-colors">EN</button>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-200 dark:border-gray-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-500 dark:text-gray-500 text-sm text-center md:text-left">
                        &copy; {new Date().getFullYear()} D-Software. Todos los derechos reservados.
                    </p>

                    <div className="flex items-center gap-4">
                        {isAuthenticated ? (
                            <Link href="/admin/dashboard" className="text-xs text-primary hover:text-accent transition-colors flex items-center gap-1 font-semibold" aria-label="Admin Dashboard">
                                <span className="w-2 h-2 rounded-full bg-green-500"></span> D-Software
                            </Link>
                        ) : (
                            <Link href="/admin/login" className="text-xs text-midnight-blue/50 dark:text-sky-blue/30 hover:text-primary transition-colors flex items-center gap-1" aria-label="Admin Access">
                                <span className="w-2 h-2 rounded-full bg-current"></span> Admin
                            </Link>
                        )}

                        <div className="flex items-center gap-2 text-sm text-gray-500">
                            <span>Desarrollado con</span>
                            <span className="text-red-500">♥</span>
                            <span>y Next.js</span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
