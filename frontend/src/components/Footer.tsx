'use client';

import Link from 'next/link';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaChevronDown } from 'react-icons/fa';
import { useAuth } from '@/context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

// Stripe/Vercel inspired Animation Variants
const containerVariants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number] }
    }
};

export default function Footer() {
    const { isAuthenticated } = useAuth();

    // JS-driven state for butter-smooth mobile accordions (Stripe style)
    const [openSection, setOpenSection] = useState<string | null>(null);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 1024); // lg breakpoint is 1024px
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    // On desktop, all sections are always open. On mobile, toggle.
    const toggleSection = (section: string) => {
        if (!isMobile) return;
        setOpenSection(openSection === section ? null : section);
    };

    const isSectionOpen = (section: string) => !isMobile || openSection === section;

    return (
        <footer className="relative bg-[#020611] pt-20 pb-10 border-t border-white/[0.03] overflow-hidden font-sans selection:bg-[#00BFFF]/30">

            {/* Absolute Glassmorphism & Glow Background (SaaS Premium) */}
            <div className="absolute inset-0 bg-[#0A101D] opacity-40 mix-blend-color-burn pointer-events-none"></div>
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4/5 md:w-1/2 h-px bg-gradient-to-r from-transparent via-[#00BFFF]/20 to-transparent"></div>
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#00BFFF] opacity-[0.015] blur-[120px] rounded-full pointer-events-none translate-x-1/2 -translate-y-1/2"></div>

            <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-8 relative z-10 w-full">

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-10%" }}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-y-12 lg:gap-x-12 xl:gap-x-20 mb-20"
                >

                    {/* Brand Column */}
                    <motion.div variants={itemVariants} className="lg:col-span-4 flex flex-col items-start pr-0 lg:pr-8">
                        <Link
                            href="/"
                            className="block mb-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00BFFF]/50 rounded-sm transition-shadow group"
                            aria-label="Ir al inicio de D-Software"
                        >
                            <span className="text-2xl md:text-[28px] font-extrabold text-white tracking-[-0.03em] flex items-center gap-2">
                                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#00BFFF] to-blue-600 shadow-[0_0_20px_rgba(0,191,255,0.4)] flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                                    <div className="w-2.5 h-2.5 bg-white rounded-sm"></div>
                                </div>
                                D-Software
                            </span>
                        </Link>
                        <p className="text-[#8892B0] text-[15px] leading-[1.7] mb-8 font-medium max-w-[320px]">
                            Construimos infraestructura digital de alto impacto para empresas que lideran el futuro tecnológico.
                        </p>

                        {/* Social Icons (Vercel Style Hover) */}
                        <div className="flex items-center gap-3.5">
                            {[
                                { icon: FaFacebook, label: "Facebook" },
                                { icon: FaTwitter, label: "Twitter" },
                                { icon: FaInstagram, label: "Instagram" },
                                { icon: FaLinkedin, label: "LinkedIn" }
                            ].map((social, i) => (
                                <a
                                    key={i}
                                    href="#"
                                    aria-label={social.label}
                                    className="w-[42px] h-[42px] rounded-full bg-white/[0.02] border border-white/[0.06] flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/[0.08] hover:border-white/10 hover:-translate-y-1 hover:shadow-[0_8px_16px_rgba(0,0,0,0.6)] transition-all duration-[300ms] ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
                                >
                                    <social.icon size={16} />
                                </a>
                            ))}
                        </div>
                    </motion.div>

                    {/* Services Column */}
                    <motion.div variants={itemVariants} className="lg:col-span-3">
                        <div className="border-t border-white/5 pt-5 lg:pt-0 lg:border-t-0">
                            <button
                                onClick={() => toggleSection('services')}
                                className="w-full flex items-center justify-between text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00BFFF]/50 rounded-sm lg:cursor-default"
                                aria-expanded={isSectionOpen('services')}
                            >
                                <h4 className="text-[13px] font-extrabold text-gray-100 uppercase tracking-[0.18em]">Servicios</h4>
                                <FaChevronDown className={`text-gray-500 transition-transform duration-300 ${isSectionOpen('services') ? 'rotate-180 text-[#00BFFF]' : ''} lg:hidden`} size={12} />
                            </button>

                            <AnimatePresence initial={false}>
                                {isSectionOpen('services') && (
                                    <motion.ul
                                        initial={isMobile ? { height: 0, opacity: 0 } : false}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={isMobile ? { height: 0, opacity: 0 } : {}}
                                        transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
                                        className="overflow-hidden lg:overflow-visible mt-5 lg:mt-7 space-y-4"
                                    >
                                        {['Desarrollo Web', 'Apps Móviles', 'Cloud Computing', 'Ciberseguridad', 'Consultoría IT'].map((item) => (
                                            <li key={item}>
                                                <Link
                                                    href="#services"
                                                    className="inline-block text-[15px] font-medium text-[#8892B0] hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:text-white rounded-sm group relative"
                                                >
                                                    {item}
                                                    <span className="absolute -bottom-1 left-0 w-0 h-[1.5px] bg-gradient-to-r from-[#00BFFF] to-cyan-400 transition-all duration-[300ms] ease-out group-hover:w-full"></span>
                                                </Link>
                                            </li>
                                        ))}
                                    </motion.ul>
                                )}
                            </AnimatePresence>
                        </div>
                    </motion.div>

                    {/* Company Column */}
                    <motion.div variants={itemVariants} className="lg:col-span-2">
                        <div className="border-t border-white/5 pt-5 lg:pt-0 lg:border-t-0">
                            <button
                                onClick={() => toggleSection('company')}
                                className="w-full flex items-center justify-between text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00BFFF]/50 rounded-sm lg:cursor-default"
                                aria-expanded={isSectionOpen('company')}
                            >
                                <h4 className="text-[13px] font-extrabold text-gray-100 uppercase tracking-[0.18em]">Empresa</h4>
                                <FaChevronDown className={`text-gray-500 transition-transform duration-300 ${isSectionOpen('company') ? 'rotate-180 text-[#00BFFF]' : ''} lg:hidden`} size={12} />
                            </button>

                            <AnimatePresence initial={false}>
                                {isSectionOpen('company') && (
                                    <motion.ul
                                        initial={isMobile ? { height: 0, opacity: 0 } : false}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={isMobile ? { height: 0, opacity: 0 } : {}}
                                        transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
                                        className="overflow-hidden lg:overflow-visible mt-5 lg:mt-7 space-y-4"
                                    >
                                        {['Nosotros', 'Equipo', 'Carreras', 'Blog', 'Contacto'].map((item) => (
                                            <li key={item}>
                                                <Link
                                                    href={item === 'Blog' ? '#blog' : item === 'Contacto' ? '#contact' : '#'}
                                                    className="inline-block text-[15px] font-medium text-[#8892B0] hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:text-white rounded-sm group relative"
                                                >
                                                    {item}
                                                    <span className="absolute -bottom-1 left-0 w-0 h-[1.5px] bg-gradient-to-r from-[#00BFFF] to-cyan-400 transition-all duration-[300ms] ease-out group-hover:w-full"></span>
                                                </Link>
                                            </li>
                                        ))}
                                    </motion.ul>
                                )}
                            </AnimatePresence>
                        </div>
                    </motion.div>

                    {/* Legal Column */}
                    <motion.div variants={itemVariants} className="lg:col-span-3 flex flex-col">
                        <div className="border-t border-white/5 pt-5 lg:pt-0 lg:border-t-0 lg:mb-12">
                            <button
                                onClick={() => toggleSection('legal')}
                                className="w-full flex items-center justify-between text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00BFFF]/50 rounded-sm lg:cursor-default"
                                aria-expanded={isSectionOpen('legal')}
                            >
                                <h4 className="text-[13px] font-extrabold text-gray-100 uppercase tracking-[0.18em]">Legal</h4>
                                <FaChevronDown className={`text-gray-500 transition-transform duration-300 ${isSectionOpen('legal') ? 'rotate-180 text-[#00BFFF]' : ''} lg:hidden`} size={12} />
                            </button>

                            <AnimatePresence initial={false}>
                                {isSectionOpen('legal') && (
                                    <motion.ul
                                        initial={isMobile ? { height: 0, opacity: 0 } : false}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={isMobile ? { height: 0, opacity: 0 } : {}}
                                        transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
                                        className="overflow-hidden lg:overflow-visible mt-5 lg:mt-7 space-y-4"
                                    >
                                        {['Términos de Uso', 'Política de Privacidad', 'Cookies'].map((item) => (
                                            <li key={item}>
                                                <Link
                                                    href="#"
                                                    className="inline-block text-[15px] font-medium text-[#8892B0] hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:text-white rounded-sm group relative"
                                                >
                                                    {item}
                                                    <span className="absolute -bottom-1 left-0 w-0 h-[1.5px] bg-gradient-to-r from-[#00BFFF] to-cyan-400 transition-all duration-[300ms] ease-out group-hover:w-full"></span>
                                                </Link>
                                            </li>
                                        ))}
                                    </motion.ul>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Language Selector (Stripe-like subtle switch) */}
                        <div className="border-t border-white/5 pt-8 lg:pt-0 lg:border-t-0 mt-8 lg:mt-0">
                            <h4 className="text-[12px] font-extrabold text-gray-500 mb-4 uppercase tracking-[0.2em]">Región</h4>
                            <div className="inline-flex items-center p-1 rounded-xl bg-white/[0.02] border border-white/[0.05] shadow-inner">
                                <button
                                    className="px-5 py-2 rounded-lg bg-white/[0.08] text-white text-[13.5px] font-semibold border border-white/10 shadow-[0_2px_8px_rgba(0,0,0,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
                                    aria-label="Idioma: Español"
                                    aria-current="true"
                                >
                                    ES
                                </button>
                                <button
                                    className="px-5 py-2 rounded-lg text-gray-500 hover:text-gray-300 text-[13.5px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
                                    aria-label="Language: English"
                                >
                                    EN
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>

                {/* Sub-Footer (Bottom Bar) */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.4 }}
                    className="pt-8 flex flex-col md:flex-row justify-between items-center gap-6 border-t border-white/[0.05] relative z-10"
                >
                    <p className="text-gray-500/80 text-[14px] font-medium text-center md:text-left">
                        &copy; {new Date().getFullYear()} D-Software. Todos los derechos reservados.
                    </p>

                    <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-4">

                        {/* Built With Tech Stack Indicator */}
                        <div className="flex items-center gap-2 text-[13.5px] font-medium text-gray-500/80">
                            <span>Engineered with</span>
                            <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.02] border border-white/[0.05] shadow-[inset_0_1px_0_rgba(255,255,255,0.02)]">
                                <span className="text-gray-300">Next.js</span>
                            </span>
                        </div>

                        {/* Administrative Access Link */}
                        {isAuthenticated ? (
                            <Link
                                href="/admin/dashboard"
                                className="group flex items-center gap-2.5 text-[13px] font-semibold text-gray-400 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30 rounded-md px-1"
                                aria-label="Ir al Panel de Administración"
                            >
                                <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)] relative">
                                    <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-30"></span>
                                </span>
                                Panel Activo
                            </Link>
                        ) : (
                            <Link
                                href="/admin/login"
                                className="flex items-center gap-2 text-[12px] font-bold text-gray-600 hover:text-gray-400 transition-colors uppercase tracking-[0.1em] focus-visible:outline-none rounded-md px-1"
                                aria-label="Acceso para Administradores"
                            >
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"></path></svg>
                                Auth
                            </Link>
                        )}
                    </div>
                </motion.div>
            </div>
        </footer>
    );
}
