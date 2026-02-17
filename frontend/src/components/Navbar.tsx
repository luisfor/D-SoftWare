"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FaBars, FaTimes, FaChevronDown } from 'react-icons/fa';
import { cn } from '@/lib/utils';

const navLinks = [
    { name: 'INICIO', href: '/' },
    {
        name: 'DISEÑO WEB',
        href: '#services',
        hasDropdown: true,
        submenu: [
            { name: 'Landing Page', href: '#landing-page' },
            { name: 'Sitio web básico', href: '#basic-site' },
            { name: 'Sitio web empresarial', href: '#corporate-site' },
            { name: 'Diseño de Tienda Online', href: '#ecommerce' },
            { name: 'Soporte y Mantenimiento Sitio Web', href: '#maintenance' },
        ]
    },
    { name: 'CURSOS', href: '#courses' },
    { name: 'TESTIMONIOS', href: '#testimonials' },
    { name: 'BLOG', href: '/blog' },
    { name: 'CONTÁCTANOS', href: '/contact' },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState('home');
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 40);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Scroll Spy / Active Section Logic
    useEffect(() => {
        const handleScrollSpy = () => {
            if (pathname !== '/') return;

            // Map hrefs to section IDs
            const sections = navLinks.map(link => {
                if (link.href === '/') return 'home';
                return link.href.startsWith('#') ? link.href.replace('#', '') : null;
            }).filter(Boolean);

            // Find the active section based on scroll position
            const scrollPosition = window.scrollY + 100; // Offset for sticky header

            for (const sectionId of sections) {
                if (!sectionId) continue;
                const element = document.getElementById(sectionId);
                if (element) {
                    const offsetTop = element.offsetTop;
                    const offsetHeight = element.offsetHeight;

                    if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
                        setActiveSection(sectionId);
                        break;
                    }
                }
            }
        };

        window.addEventListener('scroll', handleScrollSpy);
        // Initial check
        handleScrollSpy();

        return () => window.removeEventListener('scroll', handleScrollSpy);
    }, [pathname]);

    const isActive = (href: string) => {
        if (pathname === '/') {
            if (href === '/') {
                return activeSection === 'home';
            }
            if (href.startsWith('#')) {
                const sectionId = href.replace('#', '');
                return activeSection === sectionId;
            }
        }
        return pathname === href;
    };

    // Helper to get correct href based on current page
    const getHref = (href: string) => {
        if (href.startsWith('#') && pathname !== '/') {
            return `/${href}`;
        }
        return href;
    }

    return (
        <nav className="sticky top-0 z-40 w-full bg-white/80 backdrop-blur-md border-b border-gray-100 dark:bg-gray-900/80 dark:border-gray-800 transition-all duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className={cn("flex justify-between items-center transition-all duration-300", isScrolled ? "h-16" : "h-24")}>
                    <div className="flex-shrink-0 flex flex-col items-center justify-center">
                        <Link href="/" className="block text-center group">
                            <span className={cn(
                                "block font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent transition-all duration-300 leading-none",
                                isScrolled ? "text-2xl" : "text-4xl"
                            )}>
                                D-Software
                            </span>
                            <span className={cn(
                                "block text-[10px] tracking-wider font-medium uppercase transition-all duration-300 overflow-hidden whitespace-nowrap w-full",
                                isScrolled ? "h-0 opacity-0" : "h-auto opacity-100 mt-1",
                                "text-gray-500 dark:text-gray-400"
                            )}>
                                <span className="flex items-center justify-between w-full gap-2">
                                    <span className="h-[1px] bg-primary rounded-full flex-1"></span>
                                    <span>Diseñamos tu Sitio Web</span>
                                    <span className="h-[1px] bg-primary rounded-full flex-1"></span>
                                </span>
                            </span>
                        </Link>
                    </div>

                    <div className="hidden md:flex space-x-8">
                        {navLinks.map((link) => (
                            <div key={link.name} className="relative group flex items-center h-full">
                                <Link
                                    href={getHref(link.href)}
                                    className={cn(
                                        "flex items-center gap-1 text-sm font-bold transition-all tracking-wide py-2 relative",
                                        isActive(link.href)
                                            ? "text-primary dark:text-accent"
                                            : "text-gray-700 hover:text-primary dark:text-gray-300 dark:hover:text-accent"
                                    )}
                                >
                                    {link.name}
                                    {link.hasDropdown && <FaChevronDown className="text-xs group-hover:rotate-180 transition-transform duration-200" />}

                                    {/* Active underline indicator */}
                                    {isActive(link.href) && (
                                        <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary dark:bg-accent rounded-full transition-all duration-300"></span>
                                    )}
                                </Link>

                                {/* Dropdown Menu */}
                                {link.hasDropdown && link.submenu && (
                                    <div className="absolute top-full left-0 mt-0 w-72 bg-white dark:bg-[#0A192F] shadow-2xl rounded-lg border border-gray-100 dark:border-gray-800 py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 z-50">
                                        {link.submenu.map((subItem) => (
                                            <Link
                                                key={subItem.name}
                                                href={getHref(subItem.href)}
                                                className="block px-6 py-3 text-sm text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-primary dark:hover:text-accent transition-colors border-b border-gray-50 dark:border-gray-800 last:border-0"
                                            >
                                                {subItem.name}
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    <div className="md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-gray-700 dark:text-gray-300 focus:outline-none hover:text-primary dark:hover:text-accent transition-colors"
                        >
                            {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {isOpen && (
                <div className="md:hidden absolute top-16 left-0 w-full bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 shadow-lg">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={getHref(link.href)}
                                className={cn(
                                    "block px-3 py-2 rounded-md text-base font-medium transition-colors",
                                    isActive(link.href)
                                        ? "text-primary bg-primary/10 dark:text-accent dark:bg-accent/10"
                                        : "text-gray-700 hover:text-primary dark:text-gray-300 dark:hover:text-accent hover:bg-gray-50 dark:hover:bg-gray-800"
                                )}
                                onClick={() => setIsOpen(false)}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </nav>
    );
}
