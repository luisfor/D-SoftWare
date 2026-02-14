"use client";

import { useEffect, useRef } from 'react';
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion';
import { FaRocket, FaHandshake, FaLightbulb, FaCogs, FaShieldAlt, FaChartLine } from 'react-icons/fa';

const benefits = [
    {
        title: "Domina tu Mercado",
        description: "No dejes que tu competencia te supere. Implementamos tecnología de punta para que siempre estés un paso adelante en tu industria.",
        icon: FaLightbulb,
    },
    {
        title: "Maximiza tu Rentabilidad",
        description: "Olvídate del software genérico. Creamos herramientas diseñadas para tus procesos, eliminando cuellos de botella y errores manuales.",
        icon: FaCogs,
    },
    {
        title: "Blindaje Corporativo",
        description: "Duerme tranquilo sabiendo que tus activos digitales están blindados contra amenazas con protocolos de seguridad de grado bancario.",
        icon: FaShieldAlt,
    },
    {
        title: "Escala sin Límites",
        description: "Tu negocio crecerá, y tu software también. Arquitecturas preparadas para escalar de 100 a 1 millón de usuarios sin interrupciones.",
        icon: FaRocket,
    },
    {
        title: "Socio Estratégico 24/7",
        description: "No somos un proveedor más. Somos tu departamento de TI externo, garantizando continuidad operativa y respuesta inmediata.",
        icon: FaHandshake,
    },
    {
        title: "Retorno Garantizado",
        description: "Cada línea de código tiene un propósito: aumentar tus ingresos, reducir tus costos o mejorar la experiencia de tus clientes.",
        icon: FaChartLine,
    },
];

const stats = [
    { value: 20, label: "Años de Experiencia", suffix: "+" },
    { value: 350, label: "Clientes Satisfechos", suffix: "+" },
    { value: 98, label: "Satisfacción del Cliente", suffix: "%" },
];

function Counter({ value, suffix }: { value: number, suffix: string }) {
    const ref = useRef<HTMLSpanElement>(null);
    const motionValue = useMotionValue(0);
    const springValue = useSpring(motionValue, { damping: 50, stiffness: 100 });
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    useEffect(() => {
        if (isInView) {
            motionValue.set(value);
        }
    }, [motionValue, isInView, value]);

    useEffect(() => {
        return springValue.on("change", (latest) => {
            if (ref.current) {
                ref.current.textContent = Math.floor(latest).toString();
            }
        });
    }, [springValue]);

    return <span className="flex items-center"><span ref={ref}>0</span>{suffix}</span>;
}

export default function ValueProposition() {
    return (
        <section id="why-us" className="py-24 bg-white dark:bg-gray-950 relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl"></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <motion.h2
                        className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        ¿Por qué elegir <span className="text-primary">D-Software</span>?
                    </motion.h2>
                    <motion.p
                        className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        Más que proveedores de código, somos tus socios estratégicos en la transformación digital.
                        Combinamos experiencia técnica con visión de negocio.
                    </motion.p>
                </div>

                {/* Benefits Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
                    {benefits.map((benefit, index) => (
                        <motion.div
                            key={index}
                            className="bg-gray-50 dark:bg-[#0B1120] p-8 rounded-2xl border border-gray-100 dark:border-gray-800 hover:border-primary/50 dark:hover:border-primary/50 transition-all duration-300 group hover:shadow-2xl hover:shadow-primary/10"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <div className="w-14 h-14 bg-white dark:bg-gray-900 rounded-xl flex items-center justify-center text-primary mb-6 shadow-sm group-hover:scale-110 transition-transform duration-300 border border-gray-100 dark:border-gray-800">
                                <benefit.icon size={28} />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-primary transition-colors">
                                {benefit.title}
                            </h3>
                            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                                {benefit.description}
                            </p>
                        </motion.div>
                    ))}
                </div>

                {/* Stats Section */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-gray-100 dark:border-gray-800 pt-16">
                    {stats.map((stat, index) => (
                        <div key={index} className="text-center">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.5 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.2 }}
                                className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent mb-2 flex justify-center"
                            >
                                <Counter value={stat.value} suffix={stat.suffix} />
                            </motion.div>
                            <p className="text-lg font-medium text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                                {stat.label}
                            </p>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}
