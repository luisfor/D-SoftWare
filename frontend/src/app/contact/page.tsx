"use client";

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaPaperPlane, FaWhatsapp, FaLinkedin, FaInstagram, FaCheckCircle } from 'react-icons/fa';
import { motion } from 'framer-motion';
import Image from 'next/image';

// Validation Schema
const contactSchema = z.object({
    name: z.string().min(2, "El nombre es obligatorio"),
    email: z.string().email("Email inválido"),
    phone: z.string().min(7, "Teléfono inválido"),
    message: z.string().min(10, "El mensaje es muy corto"),
    terms: z.boolean().refine(val => val === true, "Debes aceptar los términos")
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function ContactPage() {
    const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<ContactFormData>({
        resolver: zodResolver(contactSchema)
    });

    const onSubmit = async (data: ContactFormData) => {
        await new Promise(resolve => setTimeout(resolve, 2000));
        alert("Mensaje enviado con éxito");
        reset();
    };

    return (
        <main className="bg-[#0B1120] min-h-screen pb-20">

            {/* HER HERO SECTION */}
            <section className="relative h-[400px] flex items-center justify-center overflow-hidden">
                {/* Background Image with Overlay */}
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-[#0B1120]/80 z-10"></div>
                    {/* Using a placeholder gradient if the specific image isn't perfect, but trying to simulate the 'Team' vibe */}
                    <div className="absolute inset-0 bg-gradient-to-r from-[#00BFFF]/20 to-[#0B1120] z-10"></div>
                    <img
                        src="/contact-hero.png"
                        alt="Team D-Software"
                        className="w-full h-full object-cover opacity-50"
                    // Fallback in case image is missing, the gradient above handles the aesthetic
                    />
                </div>

                <div className="relative z-20 text-center px-4 max-w-4xl mx-auto mt-16">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-6xl font-extrabold text-white mb-4 tracking-tight"
                    >
                        ¡CONTÁCTANOS!
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-lg text-gray-300 max-w-2xl mx-auto"
                    >
                        Somos el equipo que te ayudará en el proceso de ideación, consolidación y aceleración digital de tu empresa.
                    </motion.p>
                </div>
            </section>

            {/* MAIN CONTENT SPLIT */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-30">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">

                    {/* LEFT COLUMN: INFO & MAP */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="bg-[#0B1120] p-8 lg:pt-20"
                    >
                        <div className="mb-12">
                            <h2 className="text-3xl font-bold text-white mb-6">Servicio al cliente</h2>
                            <p className="text-gray-400 leading-relaxed mb-8">
                                ¿Necesitas ayuda urgente o tienes algún comentario sobre nuestros servicios?
                                Por favor contáctanos y un asesor especializado te contestará en pocos minutos.
                            </p>

                            <h3 className="text-2xl font-bold text-white mb-6 border-b border-gray-800 pb-2">Llámanos</h3>

                            <div className="space-y-6">
                                <div className="flex items-start gap-4 text-gray-300 hover:text-[#00BFFF] transition-colors">
                                    <FaPhone className="text-2xl text-[#00BFFF] mt-1" />
                                    <div>
                                        <p className="font-bold">+57 316 043 7913</p>
                                        <p className="text-sm text-gray-500">Lunes a Viernes, 8am - 6pm</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4 text-gray-300 hover:text-[#00BFFF] transition-colors">
                                    <FaWhatsapp className="text-2xl text-[#00BFFF] mt-1" />
                                    <div>
                                        <p className="font-bold">+57 300 123 4567</p>
                                        <p className="text-sm text-gray-500">Soporte vía WhatsApp</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4 text-gray-300 hover:text-[#00BFFF] transition-colors">
                                    <FaEnvelope className="text-2xl text-[#00BFFF] mt-1" />
                                    <div>
                                        <p className="font-bold">contacto@d-software.com</p>
                                        <p className="text-sm text-gray-500">Consultas generales</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4 text-gray-300 hover:text-[#00BFFF] transition-colors">
                                    <FaMapMarkerAlt className="text-2xl text-[#00BFFF] mt-1" />
                                    <div>
                                        <p className="font-bold">Cartagena de Indias, Colombia</p>
                                        <p className="text-sm text-gray-500">Dg. 23a, San Isidro</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* MAP */}
                        <div className="w-full h-64 rounded-2xl overflow-hidden border border-gray-800 shadow-lg relative grayscale hover:grayscale-0 transition-all duration-500">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3924.3662580556205!2d-75.5118782!3d10.3944594!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8ef625eb92de5107%3A0x193b39404033c0bb!2sD-SoftWare!5e0!3m2!1sen!2sco!4v1707160000000!5m2!1sen!2sco"
                                className="w-full h-full border-0"
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            ></iframe>
                        </div>

                    </motion.div>

                    {/* RIGHT COLUMN: FLOATING FORM CARD */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="bg-white rounded-3xl p-8 lg:p-10 shadow-2xl relative"
                    >
                        <div className="text-center mb-8">
                            <h3 className="text-2xl font-bold text-gray-900 mb-2">Solicita más información</h3>
                            <p className="text-gray-500 text-sm">
                                Déjanos tus datos y te llamaremos en pocos minutos para hablar sobre tu proyecto.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase mb-1 ml-1">Nombre y Apellidos *</label>
                                <input
                                    {...register("name")}
                                    className={`w-full px-4 py-3 rounded-xl bg-gray-50 border ${errors.name ? 'border-red-500' : 'border-gray-200'} text-gray-900 focus:border-[#00BFFF] focus:ring-2 focus:ring-[#00BFFF]/20 outline-none transition-all placeholder-gray-400`}
                                    placeholder="Escribe tu nombre aquí"
                                />
                                {errors.name && <span className="text-red-500 text-xs ml-1">{errors.name.message}</span>}
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase mb-1 ml-1">Email *</label>
                                <input
                                    {...register("email")}
                                    className={`w-full px-4 py-3 rounded-xl bg-gray-50 border ${errors.email ? 'border-red-500' : 'border-gray-200'} text-gray-900 focus:border-[#00BFFF] focus:ring-2 focus:ring-[#00BFFF]/20 outline-none transition-all placeholder-gray-400`}
                                    placeholder="Escribe tu correo electrónico aquí"
                                />
                                {errors.email && <span className="text-red-500 text-xs ml-1">{errors.email.message}</span>}
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase mb-1 ml-1">Número Celular *</label>
                                <input
                                    {...register("phone")}
                                    className={`w-full px-4 py-3 rounded-xl bg-gray-50 border ${errors.phone ? 'border-red-500' : 'border-gray-200'} text-gray-900 focus:border-[#00BFFF] focus:ring-2 focus:ring-[#00BFFF]/20 outline-none transition-all placeholder-gray-400`}
                                    placeholder="Escribe tu número celular"
                                />
                                {errors.phone && <span className="text-red-500 text-xs ml-1">{errors.phone.message}</span>}
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase mb-1 ml-1">Mensaje</label>
                                <textarea
                                    {...register("message")}
                                    rows={4}
                                    className={`w-full px-4 py-3 rounded-xl bg-gray-50 border ${errors.message ? 'border-red-500' : 'border-gray-200'} text-gray-900 focus:border-[#00BFFF] focus:ring-2 focus:ring-[#00BFFF]/20 outline-none transition-all placeholder-gray-400 resize-none`}
                                    placeholder="Escribe tu mensaje aquí"
                                ></textarea>
                                {errors.message && <span className="text-red-500 text-xs ml-1">{errors.message.message}</span>}
                            </div>

                            <div className="flex items-start gap-2">
                                <input
                                    type="checkbox"
                                    {...register("terms")}
                                    className="mt-1 w-4 h-4 text-[#00BFFF] border-gray-300 rounded focus:ring-[#00BFFF]"
                                />
                                <label className="text-xs text-gray-500 leading-tight">
                                    Acepto que me contacten por vía telefónica o WhatsApp para recibir información sobre los servicios.
                                </label>
                            </div>
                            {errors.terms && <span className="text-red-500 text-xs ml-1 block">{errors.terms.message}</span>}

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full py-4 bg-[#00BFFF] hover:bg-cyan-500 text-white font-bold rounded-xl shadow-lg shadow-[#00BFFF]/30 transition-all transform active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed uppercase tracking-wide text-sm"
                            >
                                {isSubmitting ? 'Enviando...' : 'QUIERO MÁS INFORMACIÓN'}
                            </button>
                        </form>
                    </motion.div>

                </div>
            </div>
        </main>
    );
}
