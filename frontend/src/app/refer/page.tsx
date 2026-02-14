"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { FaWhatsapp, FaArrowRight, FaUsers, FaMoneyBillWave, FaHandshake } from "react-icons/fa";

export default function ReferPage() {
    return (
        <div className="bg-white dark:bg-[#0A192F]">
            {/* Hero Section */}
            <section className="relative min-h-[80vh] flex items-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/refer-hero.png"
                        alt="Refiere y Gana"
                        fill
                        className="object-cover opacity-20 dark:opacity-30"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/70 to-transparent dark:from-[#0A192F]/95 dark:via-[#0A192F]/80 dark:to-transparent" />
                </div>

                <div className="container mx-auto px-4 relative z-10">
                    <div className="max-w-2xl">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-gray-900 dark:text-white">
                                ¡Gana dinero extra <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                                    refiriendo clientes!
                                </span>
                            </h1>
                            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                                ¿Conoces a alguien que necesite un sitio web o software a medida?
                                Únete a nuestro programa de referidos y gana comisiones por cada proyecto cerrado.
                                ¡Es fácil, rápido y seguro!
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4">
                                <Link
                                    href="https://wa.me/573160437913?text=Hola,%20quisiera%20empezar%20a%20referir%20clientes%20y%20ganar%20dinero"
                                    target="_blank"
                                    className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white transition-all bg-gradient-to-r from-primary to-accent rounded-full hover:shadow-lg hover:shadow-primary/25 hover:scale-105"
                                >
                                    <FaWhatsapp className="mr-2 text-xl" />
                                    ¡Quiero Referir!
                                </Link>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Steps Section */}
            <section className="py-20 bg-gray-50 dark:bg-gray-900/50">
                <div className="container mx-auto px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                            ¿Cómo funciona?
                        </h2>
                        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                            Ganar dinero con D-Software es muy sencillo. Solo sigue estos 3 pasos:
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        {[
                            {
                                icon: FaUsers,
                                title: "1. Refiere",
                                desc: "Recomiéndanos con amigos, familiares o empresas que necesiten soluciones digitales.",
                            },
                            {
                                icon: FaHandshake,
                                title: "2. Cerramos el Trato",
                                desc: "Nosotros nos encargamos de asesorar al cliente y cerrar el proyecto.",
                            },
                            {
                                icon: FaMoneyBillWave,
                                title: "3. ¡Gana!",
                                desc: "Recibe tu comisión directamente una vez que el cliente realice el pago.",
                            },
                        ].map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2 }}
                                className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 hover:border-primary/50 transition-colors text-center"
                            >
                                <div className="w-16 h-16 mx-auto mb-6 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                                    <step.icon size={32} />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                                    {step.title}
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400">
                                    {step.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Bottom */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="bg-gradient-to-r from-[#1e1b4b] to-primary rounded-3xl p-12 text-center text-white relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-8 opacity-10">
                            <FaMoneyBillWave size={200} />
                        </div>

                        <div className="relative z-10 max-w-3xl mx-auto">
                            <h2 className="text-3xl md:text-4xl font-bold mb-6">
                                ¿Listo para empezar a ganar?
                            </h2>
                            <p className="text-lg text-blue-100 mb-8">
                                No hay límite en lo que puedes ganar. ¡Entre más refieras, más ganas!
                                Contáctanos hoy mismo para darte de alta en el sistema.
                            </p>
                            <Link
                                href="https://wa.me/573160437913?text=Hola,%20estoy%20listo%20para%20empezar%20a%20ganar%20dinero%20refiriendo"
                                target="_blank"
                                className="inline-flex items-center px-8 py-4 bg-white text-primary font-bold rounded-full hover:bg-gray-100 transition-colors shadow-lg"
                            >
                                <FaWhatsapp className="mr-2 text-xl" />
                                Empezar Ahora
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
