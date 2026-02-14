"use client";

import { motion } from 'framer-motion';
import { FaStar, FaGoogle, FaCheckCircle, FaQuoteLeft, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const reviews = [
    {
        id: 1,
        name: "Carlos Méndez",
        time: "hace 2 semanas",
        content: "Increíble transformación digital. El nuevo ecosistema web automatizó el 80% de nuestros procesos. Profesionales de alto nivel.",
        rating: 5,
        image: "https://randomuser.me/api/portraits/men/32.jpg"
    },
    {
        id: 2,
        name: "Ana Lucía Torres",
        time: "hace 1 mes",
        content: "La migración a Zimbra nos ahorró miles de dólares en licencias. El soporte técnico es inigualable y la seguridad es top.",
        rating: 5,
        image: "https://randomuser.me/api/portraits/women/44.jpg"
    },
    {
        id: 3,
        name: "Javier Rodríguez",
        time: "hace 3 semanas",
        content: "Desarrollaron nuestra App SaaS en tiempo récord. La arquitectura en Next.js es robusta y carga al instante. Recomendados 100%.",
        rating: 5,
        image: "https://randomuser.me/api/portraits/men/67.jpg"
    },
    {
        id: 4,
        name: "Marta Gómez",
        time: "hace 5 días",
        content: "Nuestra tienda online ahora vuela. Las ventas aumentaron un 200% gracias a la optimización SEO y la experiencia de usuario.",
        rating: 5,
        image: "https://randomuser.me/api/portraits/women/12.jpg"
    },
    {
        id: 5,
        name: "Roberto Díaz",
        time: "hace 1 semana",
        content: "El panel administrativo personalizado simplificó toda nuestra operación logística. Un equipo que entiende de negocios y código.",
        rating: 5,
        image: "https://randomuser.me/api/portraits/men/22.jpg"
    },
    {
        id: 6,
        name: "Sofia Martínez",
        time: "hace 3 días",
        content: "Seguridad y confianza. Implementaron firewalls y protección SSL que blindaron nuestra plataforma. Excelentes partners.",
        rating: 5,
        image: "https://randomuser.me/api/portraits/women/28.jpg"
    }
];

export default function SocialProof() {
    return (
        <section id="reviews" className="py-24 bg-[#0B1120] relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-[#00BFFF]/5 blur-[100px] rounded-full pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                {/* Header Section */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
                        Testimonios Reales
                    </h2>

                    <div className="flex flex-col items-center gap-2">
                        <span className="text-xl font-bold text-white tracking-widest">EXCELENTE</span>
                        <div className="flex text-[#FABB05] text-2xl gap-1">
                            <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
                        </div>
                        <div className="flex items-center gap-2 text-gray-400 text-sm mt-1">
                            <span>A base de <strong>120+ reseñas</strong> en</span>
                            <div className="flex items-center gap-1 bg-white px-2 py-0.5 rounded shadow-sm">
                                <FaGoogle className="text-lg" />
                                <span className="font-bold text-gray-600">Google</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Swiper Slider */}
                <div className="mb-16 relative">
                    <Swiper
                        modules={[Navigation, Pagination, Autoplay]}
                        spaceBetween={24}
                        slidesPerView={1}
                        navigation={{
                            nextEl: '.swiper-button-next-custom',
                            prevEl: '.swiper-button-prev-custom',
                        }}
                        pagination={{
                            clickable: true,
                            dynamicBullets: true,
                        }}
                        autoplay={{ delay: 5000, disableOnInteraction: false }}
                        breakpoints={{
                            640: { slidesPerView: 1 },
                            768: { slidesPerView: 2 },
                            1024: { slidesPerView: 3 },
                        }}
                        className="reviews-swiper !pb-12"
                    >
                        {reviews.map((review) => (
                            <SwiperSlide key={review.id} className="h-full">
                                <div className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-[#00BFFF]/10 hover:border-[#00BFFF]/50 transition-all duration-300 h-full flex flex-col group relative overflow-hidden">
                                    {/* Hover Glow */}
                                    <div className="absolute inset-0 bg-[#00BFFF]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

                                    {/* Google Icon Badge */}
                                    <div className="absolute top-6 right-6 bg-white p-1.5 rounded-full shadow-md z-10">
                                        <FaGoogle className="text-[#4285F4] text-lg" />
                                    </div>

                                    {/* Quote Icon */}
                                    <FaQuoteLeft className="text-[#00BFFF]/20 text-4xl mb-6 relative z-10" />

                                    {/* Content */}
                                    <p className="text-gray-300 text-sm leading-relaxed mb-6 flex-grow relative z-10">
                                        "{review.content}"
                                    </p>

                                    {/* User Info */}
                                    <div className="flex items-center gap-4 mt-auto relative z-10 border-t border-white/5 pt-6">
                                        <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#00BFFF]/20 group-hover:border-[#00BFFF] transition-colors duration-300">
                                            <img src={review.image} alt={review.name} className="w-full h-full object-cover" />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-white text-sm group-hover:text-[#00BFFF] transition-colors">{review.name}</h4>
                                            <div className="flex items-center gap-2">
                                                <div className="flex text-[#FABB05] text-[10px]">
                                                    <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
                                                </div>
                                                <span className="text-xs text-gray-500">{review.time}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>

                    {/* Custom Navigation Arrows */}
                    <button className="swiper-button-prev-custom absolute top-1/2 -left-4 md:-left-12 transform -translate-y-1/2 z-20 bg-[#0B1120]/80 border border-[#00BFFF]/30 text-[#00BFFF] p-3 rounded-full hover:bg-[#00BFFF] hover:text-white transition-all duration-300 backdrop-blur-sm hidden md:block">
                        <FaChevronLeft size={20} />
                    </button>
                    <button className="swiper-button-next-custom absolute top-1/2 -right-4 md:-right-12 transform -translate-y-1/2 z-20 bg-[#0B1120]/80 border border-[#00BFFF]/30 text-[#00BFFF] p-3 rounded-full hover:bg-[#00BFFF] hover:text-white transition-all duration-300 backdrop-blur-sm hidden md:block">
                        <FaChevronRight size={20} />
                    </button>
                </div>

                {/* Promise Footer */}
                <div className="text-center">
                    <p className="text-gray-300 text-lg md:text-xl font-medium flex items-center justify-center gap-2 flex-wrap">
                        <FaCheckCircle className="text-[#00BFFF]" />
                        ¡Te prometemos <span className="text-[#00BFFF] font-bold">100% de satisfacción</span> en el desarrollo de tu proyecto!
                    </p>
                </div>

            </div>

            <style jsx global>{`
                .reviews-swiper .swiper-pagination-bullet {
                    background: rgba(255, 255, 255, 0.3) !important;
                    opacity: 1;
                    width: 8px;
                    height: 8px;
                    transition: all 0.3s ease;
                }
                .reviews-swiper .swiper-pagination-bullet-active {
                    background: #00BFFF !important;
                    width: 24px;
                    border-radius: 4px;
                }
            `}</style>
        </section>
    );
}
