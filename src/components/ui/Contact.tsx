"use client";

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaPaperPlane } from 'react-icons/fa';
import { motion } from 'framer-motion';

const contactSchema = z.object({
    name: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
    email: z.string().email("Email inválido"),
    subject: z.string().min(5, "El asunto es muy corto"),
    message: z.string().min(10, "El mensaje debe tener al menos 10 caracteres"),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function Contact() {
    const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<ContactFormData>({
        resolver: zodResolver(contactSchema)
    });

    const onSubmit = async (data: ContactFormData) => {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000));
        console.log(data);
        alert("Mensaje enviado con éxito (Simulación)");
        reset();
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

                        <div className="bg-white/5 backdrop-blur-xl p-8 md:p-10 rounded-3xl shadow-2xl border border-[#00BFFF]/20 relative z-10">
                            <h3 className="text-2xl font-bold text-white mb-8">Envíanos un mensaje</h3>

                            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label htmlFor="name" className="block text-sm font-bold text-gray-300 mb-2">Nombre</label>
                                        <input
                                            {...register("name")}
                                            type="text"
                                            className={`w-full px-4 py-3 rounded-xl bg-[#0B1120]/50 border ${errors.name ? 'border-red-500' : 'border-gray-700'} text-white placeholder-gray-500 focus:border-[#00BFFF] focus:ring-1 focus:ring-[#00BFFF] outline-none transition-all`}
                                            placeholder="Tu nombre"
                                        />
                                        {errors.name && <span className="text-red-400 text-xs mt-1">{errors.name.message}</span>}
                                    </div>
                                    <div>
                                        <label htmlFor="email" className="block text-sm font-bold text-gray-300 mb-2">Email</label>
                                        <input
                                            {...register("email")}
                                            type="email"
                                            className={`w-full px-4 py-3 rounded-xl bg-[#0B1120]/50 border ${errors.email ? 'border-red-500' : 'border-gray-700'} text-white placeholder-gray-500 focus:border-[#00BFFF] focus:ring-1 focus:ring-[#00BFFF] outline-none transition-all`}
                                            placeholder="tu@email.com"
                                        />
                                        {errors.email && <span className="text-red-400 text-xs mt-1">{errors.email.message}</span>}
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="subject" className="block text-sm font-bold text-gray-300 mb-2">Asunto</label>
                                    <input
                                        {...register("subject")}
                                        className={`w-full px-4 py-3 rounded-xl bg-[#0B1120]/50 border ${errors.subject ? 'border-red-500' : 'border-gray-700'} text-white placeholder-gray-500 focus:border-[#00BFFF] focus:ring-1 focus:ring-[#00BFFF] outline-none transition-all`}
                                        placeholder="Motivo de consulta"
                                    />
                                    {errors.subject && <span className="text-red-400 text-xs mt-1">{errors.subject.message}</span>}
                                </div>

                                <div>
                                    <label htmlFor="message" className="block text-sm font-bold text-gray-300 mb-2">Mensaje</label>
                                    <textarea
                                        {...register("message")}
                                        rows={4}
                                        className={`w-full px-4 py-3 rounded-xl bg-[#0B1120]/50 border ${errors.message ? 'border-red-500' : 'border-gray-700'} text-white placeholder-gray-500 focus:border-[#00BFFF] focus:ring-1 focus:ring-[#00BFFF] outline-none transition-all`}
                                        placeholder="Cuéntanos sobre tu proyecto..."
                                    ></textarea>
                                    {errors.message && <span className="text-red-400 text-xs mt-1">{errors.message.message}</span>}
                                </div>

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full py-4 bg-gradient-to-r from-[#00BFFF] to-cyan-400 text-white font-bold rounded-xl shadow-lg shadow-[#00BFFF]/20 hover:shadow-[#00BFFF]/40 hover:scale-[1.02] transition-all flex items-center justify-center gap-2 transform active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed"
                                >
                                    {isSubmitting ? 'Enviando...' : 'Enviar Mensaje'} {!isSubmitting && <FaPaperPlane />}
                                </button>
                            </form>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
