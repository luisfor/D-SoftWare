"use client";

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation, EffectFade } from 'swiper/modules';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { FaArrowRight, FaCheck } from 'react-icons/fa';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import 'swiper/css/effect-fade';

const slides = [
    {
        id: 1,
        title: "Arquitectura de Software y Soluciones Cloud",
        highlight: "para Empresas que Necesitan Escalar",
        description: "Diseñamos, desarrollamos e integramos plataformas empresariales seguras, rápidas y preparadas para el crecimiento real.",
        image: "/hero_device_software.png",
        ctaText: "Solicitar diagnóstico gratuito",
        ctaLink: "#contact"
    },
    {
        id: 2,
        title: "Infraestructura y Conectividad Empresarial de",
        highlight: "Alta Disponibilidad",
        description: "Implementamos redes seguras, VPN corporativas y arquitecturas resilientes que mantienen tu operación siempre activa.",
        image: "/hero_device_cloud.png",
        ctaText: "Explorar Soluciones",
        ctaLink: "#contact"
    },
    {
        id: 3,
        title: "Equipo Senior Especializado en",
        highlight: "Arquitectura y Desarrollo Empresarial",
        description: "Ingenieros con experiencia en proyectos reales que garantizan soluciones robustas, mantenibles y escalables.",
        image: "/hero_device_team.png",
        ctaText: "Conocer al Equipo",
        ctaLink: "#about"
    },
    {
        id: 4,
        title: "Impulsa el Crecimiento de tu Empresa con",
        highlight: "Tecnología que Sí Escala",
        description: "Convertimos procesos manuales y sistemas limitados en plataformas digitales eficientes y preparadas para el futuro.",
        image: "/hero_device_growth.png",
        ctaText: "Transformar mi Empresa",
        ctaLink: "#services"
    }
];

export default function HeroSlider() {
    return (
        <section id="home" className="relative h-[100svh] w-full bg-[#050A19] overflow-hidden flex items-center">
            {/* Dark Overlay Background - Mejora de legibilidad */}
            <div
                className="absolute inset-0 z-0 pointer-events-none"
                style={{
                    background: 'linear-gradient(rgba(5,10,25,0.75), rgba(5,10,25,0.85))'
                }}
            ></div>

            {/* Static Background Elements */}
            <div className="absolute inset-0 pointer-events-none z-0">
                <div className="absolute inset-0 z-0 opacity-10 mix-blend-overlay">
                    <img
                        src="/hero_bg_abstract.png"
                        alt="Background Pattern"
                        className="w-full h-full object-cover"
                    />
                </div>
                {/* Radial Gradient for depth */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent opacity-60"></div>
                {/* Floating Orbs */}
                <div className="absolute top-[-10%] right-[-5%] w-[400px] h-[400px] bg-primary/20 rounded-full blur-[120px] opacity-40 animate-pulse"></div>
                <div className="absolute bottom-[-10%] left-[-5%] w-[300px] h-[300px] bg-accent/20 rounded-full blur-[100px] opacity-30 animate-pulse" style={{ animationDelay: '2s' }}></div>
            </div>

            <div className="relative z-10 w-full h-full">
                <Swiper
                    modules={[Autoplay, Pagination, Navigation, EffectFade]}
                    spaceBetween={0}
                    slidesPerView={1}
                    effect="fade"
                    fadeEffect={{ crossFade: true }}
                    speed={800}
                    autoplay={{
                        delay: 6500,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: true
                    }}
                    pagination={{
                        clickable: true,
                    }}
                    navigation={true}
                    loop={true}
                    grabCursor={true}
                    className="w-full h-full hero-swiper"
                >
                    {slides.map((slide, index) => (
                        <SwiperSlide key={slide.id} className="relative w-full h-full flex items-center justify-center">
                            {({ isActive }) => (
                                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full h-full grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center pt-24 pb-16 lg:py-0">

                                    {/* Left Column: Text Content */}
                                    <div className="text-left z-20 flex flex-col justify-center h-full order-2 lg:order-1">
                                        <AnimatePresence>
                                            {isActive && (
                                                <motion.div
                                                    initial={{ opacity: 0, y: 20 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    exit={{ opacity: 0, y: -20 }}
                                                    transition={{ duration: 0.8, ease: "easeInOut", delay: 0.1 }}
                                                    className="flex flex-col h-full justify-center"
                                                >
                                                    <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-white mb-6 leading-[1.15] drop-shadow-2xl">
                                                        <span className="block">{slide.title}</span>
                                                        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary via-blue-400 to-accent mt-2">
                                                            {slide.highlight}
                                                        </span>
                                                    </h1>

                                                    <p className="mt-4 text-lg sm:text-lg lg:text-xl text-gray-300 mb-10 leading-relaxed max-w-xl font-light">
                                                        {slide.description}
                                                    </p>

                                                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-12">
                                                        <Link
                                                            href={slide.ctaLink}
                                                            aria-label={slide.ctaText}
                                                            className="px-8 py-4 bg-primary text-white rounded-md font-semibold text-lg hover:bg-opacity-90 transition-all shadow-lg hover:shadow-primary/40 flex items-center justify-center gap-3 transform hover:-translate-y-1 w-full sm:w-auto"
                                                        >
                                                            {slide.ctaText} <FaArrowRight className="text-sm" />
                                                        </Link>
                                                    </div>

                                                    {/* Trust Elements */}
                                                    <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 border-t border-white/10 pt-6">
                                                        <div className="flex items-center gap-2 text-sm text-gray-400 font-medium tracking-wide">
                                                            <FaCheck className="text-accent flex-shrink-0" />
                                                            <span>+20 proyectos empresariales</span>
                                                        </div>
                                                        <div className="flex items-center gap-2 text-sm text-gray-400 font-medium tracking-wide">
                                                            <FaCheck className="text-accent flex-shrink-0" />
                                                            <span>+350 clientes impactados</span>
                                                        </div>
                                                        <div className="flex items-center gap-2 text-sm text-gray-400 font-medium tracking-wide">
                                                            <FaCheck className="text-accent flex-shrink-0" />
                                                            <span>98% satisfacción</span>
                                                        </div>
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>

                                    {/* Right Column: Key Visual */}
                                    <div className="relative flex justify-center lg:justify-end items-center h-[35vh] sm:h-[45vh] lg:h-auto z-10 w-full order-1 lg:order-2">
                                        <AnimatePresence>
                                            {isActive && (
                                                <motion.div
                                                    className="relative w-full max-w-xl flex justify-center items-center h-full"
                                                    initial={{ opacity: 0, scale: 0.95 }}
                                                    animate={{ opacity: 1, scale: 1 }}
                                                    exit={{ opacity: 0, scale: 0.95 }}
                                                    transition={{ duration: 1, ease: "easeOut" }}
                                                >
                                                    <div className="absolute inset-0 bg-primary/10 blur-[80px] rounded-full opacity-60"></div>

                                                    {/* Use Next Image for Performance (LCP) */}
                                                    <Image
                                                        src={slide.image}
                                                        alt="Solución Empresarial AppDsoftWare"
                                                        width={700}
                                                        height={700}
                                                        priority={index === 0}
                                                        loading={index === 0 ? "eager" : "lazy"}
                                                        className="relative z-10 w-full h-full object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
                                                    />
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>

                                </div>
                            )}
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>

            {/* Custom Interpolated Pagination Styles */}
            <style jsx global>{`
                .hero-swiper .swiper-pagination {
                    bottom: 30px !important;
                    text-align: center !important;
                    width: 100% !important;
                    left: 0 !important;
                    padding: 0 !important;
                    z-index: 30;
                }
                .hero-swiper .swiper-pagination-bullet {
                    width: 10px;
                    height: 10px;
                    background-color: rgba(255, 255, 255, 0.2);
                    opacity: 1;
                    transition: all 0.4s ease;
                    margin: 0 8px !important;
                    border-radius: 10px;
                }
                .hero-swiper .swiper-pagination-bullet-active {
                    width: 32px;
                    background-color: var(--color-primary, #0ea5e9) !important;
                    box-shadow: 0 0 10px rgba(14, 165, 233, 0.5);
                }
                .hero-swiper .swiper-button-next, 
                .hero-swiper .swiper-button-prev {
                    color: rgba(255, 255, 255, 0.4);
                    transition: all 0.3s ease;
                    transform: scale(0.8);
                }
                .hero-swiper .swiper-button-next:hover, 
                .hero-swiper .swiper-button-prev:hover {
                    color: white;
                    transform: scale(0.9);
                }
                .hero-swiper .swiper-button-next::after,
                .hero-swiper .swiper-button-prev::after {
                    font-size: 24px !important;
                    font-weight: bold;
                }
                @media (max-width: 768px) {
                    .hero-swiper .swiper-button-next, 
                    .hero-swiper .swiper-button-prev {
                        display: none !important;
                    }
                    .hero-swiper .swiper-pagination {
                        bottom: 15px !important;
                    }
                }
            `}</style>
        </section>
    );
}
