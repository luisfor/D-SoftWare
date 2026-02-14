"use client";

import { FaArrowRight, FaChartLine, FaCheckCircle, FaReact, FaNodeJs, FaCloud, FaServer, FaShieldAlt, FaUserCog, FaExchangeAlt, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { SiNextdotjs, SiPostgresql, SiMariadb, SiSequelize, SiAmazon, SiGoogle } from 'react-icons/si';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const cases = [
    {
        id: 1,
        title: "Ecosistema Web Corporativo",
        category: "Desarrollo Full Stack",
        stack: [
            { name: "Next.js", icon: SiNextdotjs },
            { name: "React", icon: FaReact },
            { name: "MariaDB", icon: SiMariadb },
            { name: "Sequelize", icon: SiSequelize },
        ],
        problem: "La empresa operaba con múltiples sistemas desconectados, procesos manuales lentos y una web antigua que no convertía visitas en clientes.",
        impact: [
            "Automatización del 80% de procesos internos.",
            "Carga instantánea (<1s) mejorando SEO.",
            "Panel administrativo centralizado."
        ],
        ctaText: "Quiero un resultado similar",
        whatsappMsg: "Hola, vi el caso de éxito *Ecosistema Web Corporativo* y quiero un resultado similar.",
        image: "/projects/dashboard-preview.png"
    },
    {
        id: 2,
        title: "Infraestructura Zimbra",
        category: "Seguridad & Comunicaciones",
        stack: [
            { name: "Zimbra", icon: FaArrowRight },
            { name: "Linux", icon: FaNodeJs },
            { name: "SSL/TLS", icon: FaCheckCircle },
        ],
        problem: "Costos elevados de licencias en la nube y falta de control soberano sobre los datos confidenciales de la organización.",
        impact: [
            "Reducción del 60% en costos operativos.",
            "Soberanía total de datos y auditoría.",
            "99.9% de Uptime garantizado."
        ],
        ctaText: "Quiero un resultado similar",
        whatsappMsg: "Hola, vi el caso de éxito *Infraestructura Zimbra* y quiero un resultado similar.",
        image: "/projects/zimbra-preview.png"
    },
    {
        id: 3,
        title: "Sistema de Inventario",
        category: "Gestión de Activos",
        stack: [
            { name: "React", icon: FaReact },
            { name: "Node.js", icon: FaNodeJs },
            { name: "PostgreSQL", icon: SiPostgresql },
        ],
        problem: "Pérdida recurrente de activos tecnológicos y falta de trazabilidad en la asignación de equipos a empleados remotos.",
        impact: [
            "Trazabilidad en tiempo real de 1000+ activos.",
            "Alertas automáticas de mantenimiento.",
            "Reportes de auditoría en 1 clic."
        ],
        ctaText: "Quiero un resultado similar",
        whatsappMsg: "Hola, vi el caso de éxito *Sistema de Inventario* y quiero un resultado similar.",
        image: "/projects/inventory-preview.png"
    },
    {
        id: 4,
        title: "Migración AWS Cloud",
        category: "Infraestructura Cloud",
        stack: [
            { name: "AWS", icon: SiAmazon },
            { name: "EC2", icon: FaServer },
            { name: "S3", icon: FaCloud },
            { name: "VPC", icon: FaCheckCircle },
        ],
        problem: "Infraestructura On-Premise rígida y costosa que limitaba la escalabilidad y sufría caídas durante picos de tráfico.",
        impact: [
            "Escalado automático (Auto-scaling).",
            "99.99% de Uptime garantizado.",
            "Reducción del 40% en TCO."
        ],
        message: "Infraestructura elástica para la web",
        ctaText: "Consultar Solución",
        whatsappMsg: "Hola, me interesa consultar sobre la solución de *Migración AWS Cloud*",
        image: "/projects/aws-migration.png"
    },
    {
        id: 5,
        title: "Migración Google Workspace",
        category: "Colaboración Empresarial",
        stack: [
            { name: "Workspace", icon: SiGoogle },
            { name: "DNS", icon: FaExchangeAlt },
            { name: "Migration", icon: FaCloud },
        ],
        problem: "Migración crítica desde Office 365. Necesidad de unificar correo, documentos y reuniones en una sola plataforma colaborativa en tiempo real.",
        impact: [
            "Transición sin pérdida de datos.",
            "Productividad aumentada un 30%.",
            "Colaboración en tiempo real."
        ],
        message: "Productividad y colaboración unificada",
        ctaText: "Consultar Solución",
        whatsappMsg: "Hola, me interesa consultar sobre la solución de *Migración Google Workspace*",
        image: "/projects/workspace-migration.png"
    },
    {
        id: 6,
        title: "Administración Cloud & Seguridad",
        category: "Gestión de Identidades",
        stack: [
            { name: "Admin Console", icon: FaUserCog },
            { name: "Hardening", icon: FaShieldAlt },
            { name: "Identity", icon: FaCheckCircle },
        ],
        problem: "Gestión de accesos fragmentada y riesgos de seguridad por falta de políticas de identidad y control de dispositivos.",
        impact: [
            "SSO (Single Sign-On) implementado.",
            "Auditoría de seguridad 100%.",
            "Control total de dispositivos."
        ],
        message: "Seguridad y control total",
        ctaText: "Consultar Solución",
        whatsappMsg: "Hola, me interesa consultar sobre la solución de *Administración Cloud & Seguridad*",
        image: "/projects/cloud-admin.png"
    }
];

export default function SuccessCases() {
    return (
        <section id="portfolio" className="py-24 bg-[#0B1120] relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#00BFFF]/20 to-transparent"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <span className="text-[#00BFFF] font-bold tracking-wider uppercase text-sm mb-4 block">
                        Resultados Comprobados
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                        Casos de Éxito <span className="text-[#00BFFF]">Reales</span>
                    </h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        Transformamos infraestructura tradicional en ecosistemas digitales ágiles y seguros.
                    </p>
                </div>

                <div className="relative">
                    <Swiper
                        modules={[Navigation, Pagination, Autoplay]}
                        spaceBetween={32}
                        slidesPerView={1}
                        navigation={{
                            nextEl: '.swiper-button-next-cases',
                            prevEl: '.swiper-button-prev-cases',
                        }}
                        pagination={{
                            clickable: true,
                            dynamicBullets: true,
                        }}
                        autoplay={{ delay: 6000, disableOnInteraction: false }}
                        breakpoints={{
                            640: { slidesPerView: 1 },
                            768: { slidesPerView: 2 },
                            1024: { slidesPerView: 3 },
                        }}
                        className="cases-swiper !pb-14"
                    >
                        {cases.map((project) => (
                            <SwiperSlide key={project.id} className="!h-auto">
                                <div className="bg-white/5 backdrop-blur-sm rounded-3xl border border-white/10 overflow-hidden hover:border-[#00BFFF]/50 transition-all duration-300 group flex flex-col h-full">
                                    {/* Card Content */}
                                    <div className="p-8 flex flex-col flex-grow">
                                        <div className="mb-6">
                                            <span className="text-xs font-bold text-[#00BFFF] uppercase tracking-wider border border-[#00BFFF]/30 px-3 py-1 rounded-full bg-[#00BFFF]/10">
                                                {project.category}
                                            </span>
                                            <h3 className="text-2xl font-bold text-white mt-4 mb-2 group-hover:text-[#00BFFF] transition-colors line-clamp-2">
                                                {project.title}
                                            </h3>
                                            {project.message && (
                                                <p className="text-sm text-gray-400 italic mb-4">
                                                    "{project.message}"
                                                </p>
                                            )}
                                        </div>

                                        {/* Stack */}
                                        <div className="flex flex-wrap gap-2 mb-8">
                                            {project.stack.map((tech, idx) => (
                                                <div key={idx} className="flex items-center gap-1.5 text-gray-400 bg-white/5 px-2 py-1 rounded-md text-xs border border-white/5">
                                                    <tech.icon className="text-[#00BFFF]" />
                                                    <span>{tech.name}</span>
                                                </div>
                                            ))}
                                        </div>

                                        <div className="space-y-6 flex-grow">
                                            <div>
                                                <h4 className="text-gray-500 text-xs font-bold uppercase mb-2">El Desafío</h4>
                                                <p className="text-gray-300 text-sm leading-relaxed line-clamp-3">
                                                    {project.problem}
                                                </p>
                                            </div>

                                            <div>
                                                <h4 className="text-gray-500 text-xs font-bold uppercase mb-2">Impacto Medible</h4>
                                                <ul className="space-y-2">
                                                    {project.impact.map((item, idx) => (
                                                        <li key={idx} className="flex items-start gap-2 text-sm text-gray-300">
                                                            <FaChartLine className="text-[#00BFFF] mt-0.5 flex-shrink-0" />
                                                            <span>{item}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>

                                        <a
                                            href={`https://wa.me/573160437913?text=${encodeURIComponent(project.whatsappMsg)}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="w-full mt-8 py-3 px-4 rounded-xl bg-[#00BFFF]/10 border border-[#00BFFF]/30 text-[#00BFFF] font-bold hover:bg-[#00BFFF] hover:text-white transition-all duration-300 flex items-center justify-center gap-2 text-sm uppercase tracking-wide group-hover:shadow-lg group-hover:shadow-[#00BFFF]/20 text-center"
                                        >
                                            {project.ctaText} <FaArrowRight className="text-xs" />
                                        </a>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>

                    {/* Custom Navigation Arrows */}
                    <button className="swiper-button-prev-cases absolute top-1/2 -left-4 md:-left-12 transform -translate-y-1/2 z-20 bg-[#0B1120]/80 border border-[#00BFFF]/30 text-[#00BFFF] p-3 rounded-full hover:bg-[#00BFFF] hover:text-white transition-all duration-300 backdrop-blur-sm hidden md:block group">
                        <FaChevronLeft size={20} />
                    </button>
                    <button className="swiper-button-next-cases absolute top-1/2 -right-4 md:-right-12 transform -translate-y-1/2 z-20 bg-[#0B1120]/80 border border-[#00BFFF]/30 text-[#00BFFF] p-3 rounded-full hover:bg-[#00BFFF] hover:text-white transition-all duration-300 backdrop-blur-sm hidden md:block group">
                        <FaChevronRight size={20} />
                    </button>
                </div>
            </div>

            <style jsx global>{`
                .cases-swiper .swiper-pagination-bullet {
                    background: rgba(255, 255, 255, 0.3) !important;
                    opacity: 1;
                    width: 8px;
                    height: 8px;
                    transition: all 0.3s ease;
                }
                .cases-swiper .swiper-pagination-bullet-active {
                    background: #00BFFF !important;
                    width: 24px;
                    border-radius: 4px;
                }
            `}</style>
        </section>
    );
}
