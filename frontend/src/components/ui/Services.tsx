"use client";

import {
    FaMobileAlt, FaGamepad, FaArrowRight,
    FaShoppingCart, FaLayerGroup, FaSearch, FaServer, FaShieldAlt,
    FaReact, FaNodeJs, FaWordpress, FaStripe, FaLock, FaGoogle, FaDatabase, FaCode, FaLaptopCode
} from 'react-icons/fa';
import { SiNextdotjs, SiTailwindcss, SiPostgresql, SiGraphql, SiCloudflare, SiStrapi, SiSanity, SiExpress, SiMariadb, SiSequelize, SiAmazonwebservices, SiDocker } from 'react-icons/si';
import { motion } from 'framer-motion';

const ecosystemServices = [
    {
        title: 'Desarrollo de Plataformas Core',
        description: 'Ingeniería de software a medida. Construimos plataformas web escalables preparadas para alta concurrencia y evolución continua.',
        icon: FaLaptopCode,
        category: 'FOUNDATION',
        stack: [
            { name: 'Next.js', icon: SiNextdotjs },
            { name: 'React', icon: FaReact },
            { name: 'TypeScript', icon: FaCode },
        ]
    },
    {
        title: 'Arquitectura Cloud & Datos',
        description: 'Motores de datos de alto rendimiento. Diseñamos infraestructuras cloud y bases de datos que garantizan disponibilidad 24/7 y consistencia.',
        icon: FaServer,
        category: 'INFRASTRUCTURE',
        stack: [
            { name: 'Node.js', icon: FaNodeJs },
            { name: 'PostgreSQL', icon: SiPostgresql },
            { name: 'AWS', icon: SiAmazonwebservices },
            { name: 'Docker', icon: SiDocker },
        ]
    },
    {
        title: 'E-commerce Enterprise',
        description: 'Soluciones B2B y B2C de alta conversión. Implementamos motores transaccionales robustos con integración ERP y pasarelas globales.',
        icon: FaShoppingCart,
        category: 'BUSINESS',
        stack: [
            { name: 'Stripe', icon: FaStripe },
            { name: 'GraphQL', icon: SiGraphql },
            { name: 'API REST', icon: FaCode },
        ]
    },
    {
        title: 'Integración y CMS Headless',
        description: 'Desacoplamos el contenido de la presentación. Paneles administrativos para distribuir información a cualquier canal en tiempo real sin fricción.',
        icon: FaLayerGroup,
        category: 'CONTENT',
        stack: [
            { name: 'Strapi', icon: SiStrapi },
            { name: 'Sanity', icon: SiSanity },
            { name: 'WordPress', icon: FaWordpress },
        ]
    },
    {
        title: 'Ciberseguridad y Compliance',
        description: 'Protección activa de activos digitales. Implementamos encriptación, firewalls perimetrales (WAF) y políticas de Zero Trust para blindar su operación.',
        icon: FaShieldAlt,
        category: 'SECURITY',
        stack: [
            { name: 'Cloudflare', icon: SiCloudflare },
            { name: 'Zero Trust', icon: FaLock },
            { name: 'OWASP', icon: FaShieldAlt },
        ]
    },
    {
        title: 'Optimización y SEO Técnico',
        description: 'Auditoría técnica profunda. Optimizamos arquitectura, Core Web Vitals y metadatos estructurales para dominar los rastreadores de búsqueda.',
        icon: FaSearch,
        category: 'GROWTH',
        stack: [
            { name: 'Lighthouse', icon: FaSearch },
            { name: 'Technical SEO', icon: FaGoogle },
            { name: 'Schema', icon: FaCode },
        ]
    },
];

const comingSoon = [
    {
        title: 'Apps Móviles Nativas',
        description: 'Ecosistemas iOS y Android integrados a su arquitectura empresarial actual.',
        icon: FaMobileAlt,
    },
    {
        title: 'Simulación & Gemelos Digitales',
        description: 'Representaciones virtuales (3D/Videojuegos) para optimización de procesos industriales.',
        icon: FaGamepad,
    },
];

// Motion Variants for Staggered Entrance
const containerVariants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
            delayChildren: 0.2
        }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: "easeOut" as const }
    }
};

export default function Services() {
    return (
        <section id="services" className="py-24 md:py-32 bg-[#050A19] relative overflow-hidden">
            {/* Background Gradient & Connections */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-[#050A19] to-[#050A19]"></div>

                {/* Tech Lines Decoration */}
                <div className="absolute left-1/2 top-0 w-[1px] h-full bg-gradient-to-b from-transparent via-primary/20 to-transparent hidden lg:block opacity-50"></div>
                <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-accent/20 to-transparent hidden lg:block opacity-30"></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                {/* Headers */}
                <div className="text-center mb-20">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs font-bold tracking-widest uppercase mb-6"
                    >
                        <FaLayerGroup /> ARQUITECTURA DISTRIBUIDA
                    </motion.div>

                    <motion.h2
                        className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 tracking-tight drop-shadow-md"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                    >
                        Ecosistema Tecnológico de <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-cyan-300">Alto Nivel</span>
                    </motion.h2>

                    <motion.p
                        className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto font-light leading-relaxed"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        Plataformas, infraestructura y automatización diseñadas para operar a escala empresarial con máxima resiliencia y seguridad.
                    </motion.p>
                </div>

                {/* Ecosystem Grid */}
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20 relative"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    {ecosystemServices.map((service, index) => (
                        <motion.div
                            key={index}
                            variants={itemVariants}
                            className="bg-[#0B1120]/80 backdrop-blur-md p-8 md:p-10 rounded-2xl border border-gray-800/80 hover:border-primary/40 transition-all duration-300 flex flex-col group relative overflow-hidden hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(14,165,233,0.15)] h-full"
                        >
                            {/* Hover Dynamic Glow */}
                            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/5 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 -z-10"></div>
                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full opacity-50 transition-transform duration-500 group-hover:scale-110"></div>

                            {/* Header: Icon & Category Label */}
                            <div className="flex justify-between items-start mb-6 relative z-10">
                                <div className="w-14 h-14 bg-gray-900 rounded-xl flex items-center justify-center text-primary group-hover:text-white group-hover:bg-primary transition-all duration-300 border border-gray-800 shadow-inner group-hover:scale-110">
                                    <service.icon size={24} />
                                </div>
                                <span className="text-[10px] font-bold text-gray-500 tracking-[0.2em] uppercase font-mono mt-2 group-hover:text-primary/70 transition-colors">
                                    {service.category}
                                </span>
                            </div>

                            {/* Content */}
                            <h3 className="text-xl font-bold text-white mb-4 relative z-10 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-300 transition-all">
                                {service.title}
                            </h3>

                            <p className="text-gray-400 font-light leading-relaxed mb-8 flex-grow text-[15px] relative z-10 max-w-[65ch]">
                                {service.description}
                            </p>

                            {/* Tech Stack Pills Area */}
                            <div className="mt-auto relative z-10 border-t border-gray-800/60 pt-6">
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {service.stack.map((tech, idx) => (
                                        <span key={idx} className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#111827] border border-gray-800 text-gray-400 text-xs font-medium hover:border-primary/50 hover:text-primary transition-colors cursor-default">
                                            <tech.icon className="text-[10px] opacity-70" />
                                            {tech.name}
                                        </span>
                                    ))}
                                </div>

                                {/* Subtle contextual link instead of massive button */}
                                <a
                                    href={`https://wa.me/573160437913?text=Hola,%20me%20interesa%20solicitar%20un%20diagnóstico%20sobre:%20*${service.title}*`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="font-medium text-sm text-primary group-hover:text-white flex items-center gap-2 w-max transition-colors"
                                >
                                    Conocer más profundidad <FaArrowRight className="text-[10px] transform group-hover:translate-x-1 transition-transform" />
                                </a>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Enterprise Conversion CTA */}
                <motion.div
                    className="mt-12 bg-gradient-to-br from-[#0B1120] to-[#111827] border border-primary/20 rounded-3xl p-8 md:p-12 text-center relative overflow-hidden shadow-[0_0_50px_-15px_rgba(14,165,233,0.15)] max-w-4xl mx-auto"
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                >
                    {/* Inner glow for CTA box */}
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent opacity-80 pointer-events-none"></div>

                    <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4 relative z-10">
                        ¿Listo para llevar su arquitectura al siguiente nivel?
                    </h3>
                    <p className="text-gray-400 mb-8 max-w-2xl mx-auto relative z-10 text-lg">
                        Permítanos auditar su ecosistema actual y brindarle una ruta clara hacia la modernización y la escalabilidad de su negocio.
                    </p>
                    <a
                        href="#contact"
                        className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-primary text-white rounded-md font-bold text-lg hover:bg-opacity-90 transition-all shadow-lg hover:shadow-primary/40 hover:-translate-y-1 relative z-10"
                    >
                        Solicitar Diagnóstico Técnico <FaArrowRight className="text-sm" />
                    </a>
                </motion.div>

                {/* Coming Soon Section - Muted & Minimal */}
                <div className="relative pt-24 mt-24 border-t border-gray-800/80">
                    <div className="text-center mb-16">
                        <span className="inline-block py-1 px-3 rounded text-gray-500 font-mono text-xs font-bold tracking-widest mb-4">
                            [ ROADMAP I+D ]
                        </span>
                        <h3 className="text-2xl md:text-3xl font-bold text-gray-400">
                            Próximas Fronteras Tecnológicas
                        </h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        {comingSoon.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2, duration: 0.8 }}
                                className="bg-[#0B1120]/40 p-8 rounded-2xl border border-gray-800/50 flex items-start gap-6 group grayscale hover:grayscale-0 transition-all duration-700"
                            >
                                <div className="w-12 h-12 bg-gray-900 rounded-xl flex items-center justify-center text-gray-600 group-hover:text-primary transition-colors flex-shrink-0 border border-gray-800">
                                    <item.icon size={20} />
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold text-gray-500 mb-2 group-hover:text-gray-300 transition-colors">
                                        {item.title}
                                    </h4>
                                    <p className="text-gray-600 text-sm leading-relaxed group-hover:text-gray-400 transition-colors">
                                        {item.description}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
