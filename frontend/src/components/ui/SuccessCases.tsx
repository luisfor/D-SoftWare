"use client";

import { FaArrowRight, FaChartLine, FaCheckCircle, FaReact, FaNodeJs, FaCloud, FaServer, FaShieldAlt, FaUserCog, FaExchangeAlt, FaWhatsapp } from 'react-icons/fa';
import { SiNextdotjs, SiPostgresql, SiMariadb, SiSequelize, SiAmazon, SiGoogle } from 'react-icons/si';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

const cases = [
    {
        id: 1,
        category: "Desarrollo Full Stack",
        title: "Ecosistema Web Corporativo",
        highlightMetric: "80%",
        highlightLabel: "Automatización de Procesos",
        impact: [
            "Carga instantánea (<800ms) global.",
            "Panel administrativo unificado.",
            "Eliminación de silos de datos."
        ],
        stack: [
            { name: "Next.js", icon: SiNextdotjs },
            { name: "React", icon: FaReact },
            { name: "MariaDB", icon: SiMariadb },
            { name: "Sequelize", icon: SiSequelize },
        ],
        ctaText: "Quiero un resultado similar",
        whatsappMsg: "Hola, vi el caso de éxito *Ecosistema Web Corporativo* y quiero evaluar un resultado similar para mi empresa.",
        image: "/projects/dashboard-preview.png"
    },
    {
        id: 2,
        category: "Infraestructura Cloud",
        title: "Migración Arquitectura AWS",
        highlightMetric: "99.99%",
        highlightLabel: "Uptime Garantizado (SLA)",
        impact: [
            "Escalado elástico automático.",
            "Reducción del 40% en TCO.",
            "Recuperación ante desastres (DRP)."
        ],
        stack: [
            { name: "AWS", icon: SiAmazon },
            { name: "EC2", icon: FaServer },
            { name: "S3", icon: FaCloud },
            { name: "VPC", icon: FaCheckCircle },
        ],
        ctaText: "Quiero un resultado similar",
        whatsappMsg: "Hola, me interesa consultar sobre una solución de *Infraestructura Cloud similar a su caso de AWS*.",
        image: "/projects/aws-migration.png"
    },
    {
        id: 3,
        category: "Seguridad Corporativa",
        title: "Despliegue de Infraestructura Zimbra",
        highlightMetric: "60%",
        highlightLabel: "Reducción en Costos de Licencia",
        impact: [
            "Soberanía total de datos on-premise.",
            "Auditoría y trazabilidad completa.",
            "Encriptación End-to-End."
        ],
        stack: [
            { name: "Zimbra", icon: FaArrowRight },
            { name: "Linux", icon: FaNodeJs },
            { name: "SSL/TLS", icon: FaShieldAlt },
        ],
        ctaText: "Quiero un resultado similar",
        whatsappMsg: "Hola, vi el caso de éxito *Infraestructura Zimbra* y busco soberanía de datos similar.",
        image: "/projects/zimbra-preview.png"
    },
    {
        id: 4,
        category: "Automatización B2B",
        title: "Sistema Core de Inventario",
        highlightMetric: "1K+",
        highlightLabel: "Activos Trazados en Tiempo Real",
        impact: [
            "Cero pérdida de inventario remoto.",
            "Alertas de mantenimiento automáticas.",
            "Reportes gerenciales en 1 clic."
        ],
        stack: [
            { name: "React", icon: FaReact },
            { name: "Node.js", icon: FaNodeJs },
            { name: "PostgreSQL", icon: SiPostgresql },
        ],
        ctaText: "Quiero un resultado similar",
        whatsappMsg: "Hola, vi el caso de *Sistema de Inventario* y me interesa un desarrollo Core similar.",
        image: "/projects/inventory-preview.png"
    },
    {
        id: 5,
        category: "Colaboración Empresarial",
        title: "Transición a Google Workspace",
        highlightMetric: "30%",
        highlightLabel: "Aumento en Productividad Medible",
        impact: [
            "Migración con Zero-Downtime.",
            "Colaboración síncrona global.",
            "Gestión unificada de identidades."
        ],
        stack: [
            { name: "Workspace", icon: SiGoogle },
            { name: "DNS", icon: FaExchangeAlt },
            { name: "Migration", icon: FaCloud },
        ],
        ctaText: "Quiero un resultado similar",
        whatsappMsg: "Hola, me interesa una consultoría para *Migrar a Google Workspace*.",
        image: "/workspace-migration.png" // Should be /projects/workspace-migration.png 
    },
    {
        id: 6,
        category: "Gestión de Accesos",
        title: "Administración Cloud Zero Trust",
        highlightMetric: "100%",
        highlightLabel: "Auditoría de Seguridad Centralizada",
        impact: [
            "Implementación Single Sign-On (SSO).",
            "Control granular de dispositivos (MDM).",
            "Eliminación de contraseñas expuestas."
        ],
        stack: [
            { name: "Admin Console", icon: FaUserCog },
            { name: "Hardening", icon: FaShieldAlt },
            { name: "Identity", icon: FaCheckCircle },
        ],
        ctaText: "Quiero un resultado similar",
        whatsappMsg: "Hola, busco reforzar mi seguridad con una arquitectura *Zero Trust similar a su caso de éxito*.",
        image: "/projects/cloud-admin.png"
    }
];

// Fixing workspace path since I noticed it was wrong in the array literal but will fix it dynamically 
cases[4].image = "/projects/workspace-migration.png";

// Framer Motion Variants
const containerVariants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: { staggerChildren: 0.15, delayChildren: 0.1 }
    }
};

const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    show: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number] }
    }
};

export default function SuccessCases() {
    return (
        <section id="portfolio" className="py-24 md:py-32 bg-[#050A19] relative overflow-hidden">
            {/* Minimalist Top Separator */}
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>

            {/* Subtle Tech Background Glows */}
            <div className="absolute inset-0 pointer-events-none z-0">
                <div className="absolute top-[20%] right-[-5%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] mix-blend-screen"></div>
                <div className="absolute bottom-[10%] left-[-10%] w-[600px] h-[600px] bg-accent/5 rounded-full blur-[150px] mix-blend-screen"></div>
            </div>

            <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                {/* Section Header */}
                <div className="mb-20 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-end">
                    <div>
                        <motion.span
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="inline-flex items-center gap-2 py-1.5 px-3.5 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-sm text-primary text-xs font-bold tracking-widest uppercase mb-6 shadow-sm shadow-[#0B1120]"
                        >
                            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
                            Impacto Verificable
                        </motion.span>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15]"
                        >
                            Casos de <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-cyan-400 drop-shadow-sm">Éxito B2B</span>
                        </motion.h2>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="lg:flex lg:justify-end"
                    >
                        <p className="text-gray-300 text-lg max-w-lg font-light leading-relaxed">
                            Transformamos problemas complejos de infraestructura y software en operaciones fluidas, seguras y altamente rentables.
                        </p>
                    </motion.div>
                </div>

                {/* Grid Portfolio Layout */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10"
                >
                    {cases.map((project) => (
                        <motion.article
                            key={project.id}
                            variants={cardVariants}
                            /* Enterprise Level Micro-interactions & Visual Depth */
                            className="group flex flex-col bg-[#0B1120]/80 backdrop-blur-md rounded-2xl border border-white/5 overflow-hidden hover:-translate-y-[6px] transition-all duration-300 ease-out hover:border-white/10 hover:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.8),_0_0_25px_rgba(14,165,233,0.06)] relative h-full shadow-lg shadow-black/50"
                        >
                            {/* Hidden subtle glow that appears on hover inside the card */}
                            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-0"></div>

                            {/* 1. Image Hero Area */}
                            <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#050A19] border-b border-gray-800/80">
                                {/* Next Image with Lazy Loading */}
                                <Image
                                    src={project.image}
                                    alt={`Caso de Éxito: ${project.title}`}
                                    fill
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    className="object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                                />

                                {/* Very subtle organic overlay for realism & dark mode integration */}
                                <div className="absolute inset-0 bg-[#0B1120]/20 group-hover:bg-[#0B1120]/10 transition-colors duration-300 z-0"></div>
                                <div className="absolute inset-x-0 bottom-0 h-[70%] bg-gradient-to-t from-[#0B1120] via-[#0B1120]/80 to-transparent z-0"></div>

                                {/* Floating Category Badge - Premium Glass Effect */}
                                <div className="absolute top-4 left-4 z-10">
                                    <span className="inline-flex items-center gap-1.5 bg-black/40 backdrop-blur-md border border-white/10 text-white/90 text-[10px] font-semibold uppercase tracking-widest px-3.5 py-1.5 rounded-full shadow-[0_4px_12px_rgba(0,0,0,0.5)]">
                                        <div className="w-1.5 h-1.5 rounded-full bg-primary/80"></div>
                                        {project.category}
                                    </span>
                                </div>
                            </div>

                            {/* 2. Content Area */}
                            <div className="p-8 flex flex-col flex-grow relative z-10 pt-6">

                                {/* Title (Secondary Hierarchy) */}
                                <h3 className="text-lg md:text-xl font-medium text-gray-300 mb-6 group-hover:text-white transition-colors duration-300 line-clamp-2 leading-snug">
                                    {project.title}
                                </h3>

                                {/* 3. HIGHLIGHT METRIC (Protagonist - Primary Hierarchy) */}
                                <div className="mb-8 pb-8 border-b border-gray-800/60 relative">
                                    <div className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gray-100 via-gray-300 to-gray-500 group-hover:from-primary group-hover:to-cyan-400 transition-all duration-300 tracking-tighter mb-3 drop-shadow-md">
                                        {project.highlightMetric}
                                    </div>
                                    <div className="text-[11px] font-bold text-gray-400 uppercase tracking-widest group-hover:text-gray-300 transition-colors duration-300">
                                        {project.highlightLabel}
                                    </div>
                                </div>

                                {/* 4. Impact Bullets (Business Value) */}
                                <div className="mb-8 flex-grow">
                                    <ul className="space-y-3">
                                        {project.impact.map((item, idx) => (
                                            <li key={idx} className="flex items-start gap-3 text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                                                <FaCheckCircle className="text-primary/40 group-hover:text-primary mt-1 flex-shrink-0 text-[13px] transition-colors duration-300" />
                                                <span className="text-[14px] font-medium leading-relaxed">{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* 5. Tech Stack (Muted) */}
                                <div className="flex flex-wrap gap-2 mb-8 mt-auto">
                                    {project.stack.map((tech, idx) => (
                                        <div
                                            key={idx}
                                            className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-white/5 border border-white/5 text-gray-400 text-[11px] font-medium transition-colors hover:text-white"
                                            title={tech.name}
                                        >
                                            <tech.icon className="opacity-70 text-primary/60" />
                                            <span>{tech.name}</span>
                                        </div>
                                    ))}
                                </div>

                                {/* 6. CTA Button - Enhanced UI */}
                                <Link
                                    href={`https://wa.me/573160437913?text=${encodeURIComponent(project.whatsappMsg)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`Solicitar un resultado similar al caso ${project.title}`}
                                    className="group/btn w-full py-3.5 px-4 rounded-xl border border-white/5 text-gray-300 font-medium bg-white/5 backdrop-blur-md hover:bg-primary/10 hover:border-primary/30 hover:text-white hover:-translate-y-[2px] transition-all duration-300 ease-out flex items-center justify-center gap-2.5 text-[13px] tracking-wide hover:shadow-[0_4px_15px_rgba(14,165,233,0.15)] mt-2"
                                >
                                    <span>{project.ctaText}</span>
                                    <FaWhatsapp className="text-[17px] opacity-70 group-hover/btn:opacity-100 group-hover/btn:text-[#25D366] transition-colors duration-300" />
                                </Link>

                            </div>
                        </motion.article>
                    ))}
                </motion.div>

                {/* Bottom Global CTA Action */}
                <div className="mt-20 text-center">
                    <Link
                        href="#contact"
                        className="inline-flex items-center gap-2 text-gray-400 hover:text-white text-sm font-bold uppercase tracking-widest transition-colors group"
                    >
                        EXPLORAR TODOS LOS CASOS EN UNA LLAMADA <span className="text-primary group-hover:translate-x-1 transition-transform">→</span>
                    </Link>
                </div>

            </div>
        </section>
    );
}
