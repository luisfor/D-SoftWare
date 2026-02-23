"use client";

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaPaperPlane, FaWhatsapp, FaCheckCircle, FaExclamationCircle } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

const contactSchema = z.object({
    name: z.string().min(2, "Por favor, ingresa tu nombre completo"),
    email: z.string().email("Ingresa un correo electrónico corporativo válido"),
    subject: z.string().min(5, "El asunto debe ser un poco más descriptivo"),
    message: z.string().min(20, "Cuéntanos un poco más sobre tu proyecto (mínimo 20 caracteres)"),
    website_url: z.string().optional(), // Honeypot field (hidden)
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function Contact() {
    const [lastSubmitTime, setLastSubmitTime] = useState(0);
    const [showWaTooltip, setShowWaTooltip] = useState(false);
    const [hasStartedTyping, setHasStartedTyping] = useState(false);

    const { register, handleSubmit, formState: { errors, isSubmitting, touchedFields }, reset } = useForm<ContactFormData>({
        resolver: zodResolver(contactSchema),
        mode: 'onTouched'
    });

    // Intelligent WhatsApp Tooltip Timer
    useEffect(() => {
        let timeout: NodeJS.Timeout;
        if (hasStartedTyping && !showWaTooltip) {
            timeout = setTimeout(() => {
                setShowWaTooltip(true);
            }, 20000); // 20 seconds delay
        }
        return () => clearTimeout(timeout);
    }, [hasStartedTyping, showWaTooltip]);

    const handleFormInteraction = () => {
        if (!hasStartedTyping) setHasStartedTyping(true);
        if (showWaTooltip) setShowWaTooltip(false);
    };

    const onSubmit = async (data: ContactFormData) => {
        // 1. Anti-spam: Honeypot catch (Silent Block)
        if (data.website_url && data.website_url.length > 0) {
            await new Promise(resolve => setTimeout(resolve, 800)); // Fake delay
            reset();
            return;
        }

        // 2. Anti-spam: Rate limiting (10 seconds)
        const now = Date.now();
        if (now - lastSubmitTime < 10000) {
            // Silently block or show a soft notification
            return;
        }
        setLastSubmitTime(now);

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000));
        console.log("Mensaje válido enviado:", data);
        alert("Mensaje enviado con éxito (Simulación)");
        reset();
        setShowWaTooltip(false);
        setHasStartedTyping(false);
    };

    const getInputClasses = (fieldName: keyof ContactFormData) => {
        const hasError = !!errors[fieldName];
        const isValid = touchedFields[fieldName] && !hasError && fieldName !== 'website_url';

        const baseClass = "w-full px-4 py-3 rounded-xl bg-[#0B1120]/50 border text-white placeholder-gray-500 outline-none transition-all duration-[180ms] ease-out ";

        if (hasError) {
            return baseClass + "border-red-500/50 focus:border-red-500 focus:shadow-[0_0_0_3px_rgba(239,68,68,0.15)] bg-red-500/5";
        } else if (isValid) {
            return baseClass + "border-[#00BFFF]/40 focus:border-[#00BFFF] focus:shadow-[0_0_0_3px_rgba(0,191,255,0.15)] bg-[#00BFFF]/5";
        } else {
            return baseClass + "border-gray-700/80 focus:border-[rgba(0,200,255,0.6)] focus:shadow-[0_0_0_3px_rgba(0,200,255,0.15)]";
        }
    };

    return (
        <section id="contact" className="py-24 bg-[#0B1120] relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 skewed-bg pointer-events-none blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-accent/5 rounded-full blur-3xl pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-8 leading-tight">
                            Tu empresa merece software de <span className="text-[#00BFFF]">clase mundial</span>. <br />
                            Empecemos hoy mismo.
                        </h2>

                        <div className="mb-12 p-8 bg-white/5 rounded-2xl border-l-4 border-[#00BFFF] backdrop-blur-sm">
                            <p className="text-xl md:text-2xl font-medium text-gray-200 italic leading-relaxed">
                                "No solo creamos software, construimos el activo digital que tu empresa necesita para crecer."
                            </p>
                        </div>

                        <div className="space-y-8">
                            <div className="flex items-center space-x-6 group">
                                <div className="w-16 h-16 flex items-center justify-center rounded-full bg-[#0B1120] border border-[#00BFFF]/20 text-[#00BFFF] shadow-lg shadow-[#00BFFF]/5 transition-transform duration-300 group-hover:scale-110">
                                    <FaMapMarkerAlt size={24} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-white text-lg">Ubicación</h4>
                                    <p className="text-gray-400">Dg. 23a, San Isidro<br />Cartagena de Indias, Bolívar</p>
                                </div>
                            </div>
                            <div className="flex items-center space-x-6 group">
                                <div className="w-16 h-16 flex items-center justify-center rounded-full bg-[#0B1120] border border-[#00BFFF]/20 text-[#00BFFF] shadow-lg shadow-[#00BFFF]/5 transition-transform duration-300 group-hover:scale-110">
                                    <FaPhone size={24} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-white text-lg">Teléfono</h4>
                                    <p className="text-gray-400 font-mono text-lg">316 043 7913</p>
                                </div>
                            </div>
                            <div className="flex items-center space-x-6 group">
                                <div className="w-16 h-16 flex items-center justify-center rounded-full bg-[#0B1120] border border-[#00BFFF]/20 text-[#00BFFF] shadow-lg shadow-[#00BFFF]/5 transition-transform duration-300 group-hover:scale-110">
                                    <FaEnvelope size={24} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-white text-lg">Email</h4>
                                    <p className="text-gray-400">contacto@d-software.com</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative"
                    >
                        {/* Glow Effect */}
                        <div className="absolute inset-0 bg-[#00BFFF] blur-[60px] opacity-20 rounded-full pointer-events-none"></div>

                        <div className="bg-white/5 backdrop-blur-xl p-8 md:p-10 rounded-3xl shadow-2xl border border-[#00BFFF]/20 relative z-10 transition-transform duration-[300ms] ease-out hover:-translate-y-1">
                            <h3 className="text-2xl font-bold text-white mb-8">Envíanos un mensaje</h3>

                            <form onSubmit={handleSubmit(onSubmit)} onChange={handleFormInteraction} className="space-y-6">

                                {/* Honeypot Invisible Input */}
                                <div aria-hidden="true" className="hidden opacity-0 absolute -z-50 select-none pointer-events-none">
                                    <input type="text" {...register("website_url")} tabIndex={-1} autoComplete="off" />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <motion.div animate={errors.name ? { x: [-3, 3, -3, 3, 0] } : {}} transition={{ duration: 0.3 }} className="relative">
                                        <label htmlFor="name" className="block text-sm font-bold text-gray-300 mb-2">Nombre</label>
                                        <div className="relative">
                                            <input
                                                {...register("name")}
                                                type="text"
                                                className={getInputClasses("name")}
                                                placeholder="Tu nombre"
                                            />
                                            {touchedFields.name && !errors.name && <FaCheckCircle className="absolute right-4 top-1/2 -translate-y-1/2 text-[#00BFFF] opacity-80" />}
                                            {errors.name && <FaExclamationCircle className="absolute right-4 top-1/2 -translate-y-1/2 text-red-500 opacity-80" />}
                                        </div>
                                        <AnimatePresence>
                                            {errors.name && (
                                                <motion.span initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} className="text-red-400 text-xs font-medium mt-1.5 block absolute">
                                                    {errors.name.message}
                                                </motion.span>
                                            )}
                                        </AnimatePresence>
                                    </motion.div>

                                    <motion.div animate={errors.email ? { x: [-3, 3, -3, 3, 0] } : {}} transition={{ duration: 0.3 }} className="relative">
                                        <label htmlFor="email" className="block text-sm font-bold text-gray-300 mb-2">Email corporativo</label>
                                        <div className="relative">
                                            <input
                                                {...register("email")}
                                                type="email"
                                                className={getInputClasses("email")}
                                                placeholder="tu@empresa.com"
                                            />
                                            {touchedFields.email && !errors.email && <FaCheckCircle className="absolute right-4 top-1/2 -translate-y-1/2 text-[#00BFFF] opacity-80" />}
                                            {errors.email && <FaExclamationCircle className="absolute right-4 top-1/2 -translate-y-1/2 text-red-500 opacity-80" />}
                                        </div>
                                        <AnimatePresence>
                                            {errors.email && (
                                                <motion.span initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} className="text-red-400 text-xs font-medium mt-1.5 block absolute">
                                                    {errors.email.message}
                                                </motion.span>
                                            )}
                                        </AnimatePresence>
                                    </motion.div>
                                </div>

                                <motion.div animate={errors.subject ? { x: [-3, 3, -3, 3, 0] } : {}} transition={{ duration: 0.3 }} className="relative mt-7">
                                    <label htmlFor="subject" className="block text-sm font-bold text-gray-300 mb-2">Asunto</label>
                                    <div className="relative">
                                        <input
                                            {...register("subject")}
                                            className={getInputClasses("subject")}
                                            placeholder="Motivo de tu consulta"
                                        />
                                        {touchedFields.subject && !errors.subject && <FaCheckCircle className="absolute right-4 top-1/2 -translate-y-1/2 text-[#00BFFF] opacity-80" />}
                                        {errors.subject && <FaExclamationCircle className="absolute right-4 top-1/2 -translate-y-1/2 text-red-500 opacity-80" />}
                                    </div>
                                    <AnimatePresence>
                                        {errors.subject && (
                                            <motion.span initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} className="text-red-400 text-xs font-medium mt-1.5 block absolute">
                                                {errors.subject.message}
                                            </motion.span>
                                        )}
                                    </AnimatePresence>
                                </motion.div>

                                <motion.div animate={errors.message ? { x: [-3, 3, -3, 3, 0] } : {}} transition={{ duration: 0.3 }} className="relative mt-7">
                                    <label htmlFor="message" className="block text-sm font-bold text-gray-300 mb-2">Detalles del proyecto</label>
                                    <div className="relative">
                                        <textarea
                                            {...register("message")}
                                            rows={3}
                                            className={getInputClasses("message")}
                                            placeholder="Cuéntanos los objetivos y requerimientos de tu proyecto..."
                                        ></textarea>
                                        {touchedFields.message && !errors.message && <FaCheckCircle className="absolute right-4 top-[25px] text-[#00BFFF] opacity-80" />}
                                        {errors.message && <FaExclamationCircle className="absolute right-4 top-[25px] text-red-500 opacity-80" />}
                                    </div>
                                    <AnimatePresence>
                                        {errors.message && (
                                            <motion.span initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} className="text-red-400 text-xs font-medium mt-1.5 block absolute">
                                                {errors.message.message}
                                            </motion.span>
                                        )}
                                    </AnimatePresence>
                                </motion.div>

                                <div className="pt-6 flex flex-col items-center gap-4 relative z-10">
                                    {/* Primary CTA */}
                                    <div className="w-full">
                                        <button
                                            type="submit"
                                            disabled={isSubmitting}
                                            className="group/btn w-full py-4 bg-gradient-to-r from-[#00BFFF] to-cyan-400 text-white font-bold rounded-xl shadow-lg shadow-[#00BFFF]/20 hover:-translate-y-[2px] hover:shadow-[0_12px_30px_rgba(0,200,255,0.35)] transition-all duration-[220ms] ease-out flex items-center justify-center gap-2 transform active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
                                        >
                                            {isSubmitting ? 'Enviando...' : 'Solicitar propuesta'} {!isSubmitting && <FaPaperPlane className="transition-transform duration-[220ms] ease-out group-hover/btn:translate-x-[3px]" />}
                                        </button>

                                        <div className="mt-4 text-center">
                                            <p className="text-[12px] text-gray-500/80 font-medium tracking-wide">
                                                Respuesta en menos de 24h · Sin compromiso
                                            </p>
                                        </div>
                                    </div>

                                    {/* Divider */}
                                    <div className="w-full flex items-center gap-4 my-2 opacity-30">
                                        <div className="flex-1 h-px bg-gray-500"></div>
                                        <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">O en su lugar</span>
                                        <div className="flex-1 h-px bg-gray-500"></div>
                                    </div>

                                    {/* WhatsApp Intelligent Fallback CTA */}
                                    <div className="w-full text-center relative z-20">
                                        <AnimatePresence>
                                            {showWaTooltip && (
                                                <motion.div
                                                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                                    exit={{ opacity: 0, y: 5, scale: 0.95 }}
                                                    transition={{ duration: 0.3, ease: "easeOut" }}
                                                    className="absolute bottom-[calc(100%+12px)] left-1/2 -translate-x-1/2 w-[240px] bg-[#1E293B]/95 backdrop-blur-md text-gray-200 text-xs px-4 py-3 rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.5)] border border-white/10 pointer-events-none z-30"
                                                >
                                                    <span className="font-semibold text-white block mb-0.5">¿Buscando rapidez?</span>
                                                    Pasa a nuestro WhatsApp prioritario.
                                                    <div className="absolute -bottom-[5px] left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-[#1E293B]/95 border-r border-b border-white/10 rotate-45"></div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>

                                        <a
                                            href="https://wa.me/573160437913?text=Hola,%20quiero%20informaci%C3%B3n%20sobre%20mi%20proyecto%20de%20software"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={`group/wa inline-flex w-full md:w-auto items-center justify-center gap-2.5 py-3 px-6 rounded-xl border ${showWaTooltip ? 'border-[#25D366]/40 bg-[#25D366]/5 text-white' : 'border-white/5 bg-white/[0.02] text-gray-400'} hover:bg-white/[0.06] hover:border-white/10 hover:text-white transition-all duration-300 text-sm font-semibold relative z-20`}
                                        >
                                            <FaWhatsapp className={`text-[20px] ${showWaTooltip ? 'text-[#25D366]' : 'group-hover/wa:text-[#25D366]'} transition-colors duration-300`} />
                                            ¿Prefieres hablar por WhatsApp?
                                        </a>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
