"use client";

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation, EffectFade } from 'swiper/modules';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { FaArrowRight } from 'react-icons/fa';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import 'swiper/css/effect-fade';

const slides = [
    {
        id: 1,
        title: "Desarrollo de Software",
        subtitle: "A Medida",
        description: "Creamos soluciones tecnológicas personalizadas que transforman tu visión en realidad. Código limpio, escalable y futurista.",
        image: "/hero_device_software.png",
        ctaText: "Cotizar Proyecto",
        ctaLink: "#contact"
    },
    {
        id: 2,
        title: "Equipo de Alto",
        subtitle: "Rendimiento",
        description: "Contamos con un equipo multidisciplinario de expertos apasionados por la innovación y el éxito de tu empresa.",
        image: "/hero_device_team.png",
        ctaText: "Conócenos",
        ctaLink: "#about"
    },
    {
        id: 3,
        title: "Crecimiento Digital",
        subtitle: "Acelerado",
        description: "Impulsamos tu negocio con estrategias digitales y arquitecturas de software diseñadas para escalar sin límites.",
        image: "/hero_device_growth.png",
        ctaText: "Ver Servicios",
        ctaLink: "#services"
    },
    {
        id: 4,
        title: "Conectividad",
        subtitle: "Global",
        description: "Infraestructura robusta y soluciones en la nube que conectan tu negocio con el mundo entero.",
        image: "/hero_device_cloud.png", // Using the cleaned (software-based) image
        ctaText: "Explorar Más",
        ctaLink: "#contact"
    },
    {
        id: 5,
        title: "Innovación Móvil",
        subtitle: "Sin Fronteras",
        description: "Apps nativas y progresivas con experiencias de usuario inmersivas que redefinen la interacción móvil.",
        image: "/hero_device_mobile.png", // Using the cleaned (team-based) image
        ctaText: "Crear App",
        ctaLink: "#services"
    }
];

export default function HeroSlider() {
    return (
        <section id="home" className="relative h-screen w-full bg-[#0B1120] overflow-hidden flex items-center">
            {/* Static Background Elements */}
            <div className="absolute inset-0 pointer-events-none z-0">
                {/* Background Image */}
                <div className="absolute inset-0 z-0 opacity-20">
                    <img
                        src="/hero_bg_abstract.png"
                        alt="Hero Background"
                        className="w-full h-full object-cover"
                    />
                </div>
                {/* Radial Gradient for depth */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/20 via-[#0B1120] to-[#0B1120] opacity-80 mix-blend-multiply"></div>
                {/* Floating Orbs */}
                <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl opacity-40 animate-pulse"></div>
                <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-accent/10 rounded-full blur-3xl opacity-30 animate-pulse" style={{ animationDelay: '2s' }}></div>
            </div>

            <div className="relative z-10 w-full h-full">
                <Swiper
                    modules={[Autoplay, Pagination, Navigation, EffectFade]}
                    spaceBetween={0}
                    slidesPerView={1}
                    effect="fade"
                    fadeEffect={{ crossFade: true }}
                    autoplay={{ delay: 6000, disableOnInteraction: false }}
                    pagination={{
                        clickable: true,
                        dynamicBullets: false,
                    }}
                    navigation={true}
                    loop={true}
                    className="w-full h-full hero-swiper"
                >
                    {slides.map((slide) => (
                        <SwiperSlide key={slide.id} className="relative w-full h-full flex items-center justify-center">
                            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full h-full grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">

                                {/* Left Column: Text Content */}
                                <div className="text-left order-2 lg:order-1 z-20">
                                    <motion.div
                                        initial={{ opacity: 0, x: -30 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        transition={{ duration: 0.6, delay: 0.2 }}
                                    >
                                        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6 leading-tight drop-shadow-xl">
                                            <span className="block">{slide.title}</span>
                                            <span className="block text-primary bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
                                                {slide.subtitle}
                                            </span>
                                        </h1>
                                        <p className="mt-4 text-xl md:text-2xl text-gray-300 mb-10 drop-shadow-md leading-relaxed max-w-lg">
                                            {slide.description}
                                        </p>
                                        <div className="flex flex-col sm:flex-row gap-4">
                                            <Link
                                                href={slide.ctaLink}
                                                className="px-8 py-4 bg-primary text-white rounded-full font-bold text-lg hover:bg-opacity-90 transition-all shadow-lg hover:shadow-primary/50 flex items-center justify-center gap-2 w-fit transform hover:scale-105"
                                            >
                                                {slide.ctaText} <FaArrowRight />
                                            </Link>
                                        </div>
                                    </motion.div>
                                </div>

                                {/* Right Column: Device Image */}
                                <div className="order-1 lg:order-2 flex justify-center lg:justify-end items-center h-[50vh] lg:h-auto z-10">
                                    <motion.div
                                        className="relative w-full max-w-3xl flex justify-center items-center"
                                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                                        whileInView={{ opacity: 1, scale: 1, y: 0 }}
                                        transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
                                        whileHover={{ y: -10 }}
                                    >
                                        {/* Glow effect */}
                                        <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full opacity-0 group-hover:opacity-40 transition-opacity duration-500"></div>

                                        <img
                                            src={slide.image}
                                            alt={slide.title}
                                            // REMOVED: mix-blend-lighten brightness-75 contrast-125 masks
                                            className="relative z-10 w-full h-auto object-contain drop-shadow-2xl"
                                        />
                                    </motion.div>
                                </div>

                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>

            {/* Custom Interpolated Pagination Styles */}
            <style jsx global>{`
                .hero-swiper .swiper-pagination {
                    bottom: 40px !important;
                    text-align: center !important;
                    width: 100% !important;
                    left: 0 !important;
                    padding: 0 !important;
                }
                @media (max-width: 1024px) {
                    .hero-swiper .swiper-pagination {
                         text-align: center !important;
                         padding-left: 0 !important;
                    }
                }
                .hero-swiper .swiper-pagination-bullet {
                    width: 12px;
                    height: 12px;
                    background-color: rgba(255, 255, 255, 0.3);
                    opacity: 1;
                    transition: all 0.3s ease;
                    margin: 0 6px !important;
                }
                .hero-swiper .swiper-pagination-bullet-active {
                    width: 30px;
                    border-radius: 6px;
                    background-color: var(--color-primary, #0ea5e9) !important;
                }
                .hero-swiper .swiper-button-next, 
                .hero-swiper .swiper-button-prev {
                    color: rgba(255, 255, 255, 0.3);
                    transition: color 0.3s ease;
                }
                .hero-swiper .swiper-button-next:hover, 
                .hero-swiper .swiper-button-prev:hover {
                    color: var(--color-primary, #0ea5e9);
                }
            `}</style>
        </section>
    );
}
