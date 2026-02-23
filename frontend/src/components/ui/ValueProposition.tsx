"use client";

import { useEffect, useRef } from 'react';
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion';
import { FaServer, FaShieldAlt, FaRocket, FaInfinity, FaProjectDiagram, FaHeadset, FaArrowRight } from 'react-icons/fa';
import Link from 'next/link';

const benefits = [
    {
        title: "Modernización de Sistemas Core",
        description: "Evolucionamos tecnología legacy hacia arquitecturas cloud-native más eficientes, reduciendo costos operativos y deuda técnica acumulada.",
        icon: FaServer,
    },
    {
        title: "Seguridad y Cumplimiento B2B",
        description: "Implementamos protocolos Zero Trust y encriptación E2E para proteger activos críticos, garantizando cumplimiento de normativas internacionales.",
        icon: FaShieldAlt,
    },
    {
        title: "Escalabilidad Elástica",
        description: "Infraestructura preparada para manejar picos de demanda impredecibles sin degradar los tiempos de respuesta ni afectar la experiencia del usuario.",
        icon: FaRocket,
    },
    {
        title: "Despliegue Continuo (CI/CD)",
        description: "Automatizamos pipelines de entrega para lanzar nuevas features al mercado más rápido, con zero downtime y máximo control de calidad.",
        icon: FaInfinity,
    },
    {
        title: "Optimización Operativa",
        description: "Integramos sistemas aislados mediante APIs robustas para eliminar silos de datos y flujos de trabajo manuales propensos a errores.",
        icon: FaProjectDiagram,
    },
    {
        title: "Soporte SLA Grado Enterprise",
        description: "Respaldo técnico proactivo y monitorización 24/7 de tus activos digitales críticos. No somos proveedores, somos tu equipo extendido.",
        icon: FaHeadset,
    },
];

const stats = [
    { value: 20, label: "Años de Experiencia", suffix: "+" },
    { value: 350, label: "Clientes Empresariales", suffix: "+" },
    { value: 98, label: "Retención Anual", suffix: "%" },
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
        <section id="why-us" className="py-24 md:py-32 bg-[#0B1120] relative overflow-hidden">
            {/* Background Decor - Dark Enterprise Aesthetic */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                {/* Subtle grid pattern for technical feel */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20"></div>

                <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px]"></div>
                <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-accent/10 rounded-full blur-[120px]"></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                {/* Section Header */}
                <div className="text-center mb-20">
                    <motion.h2
                        className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 tracking-tight drop-shadow-lg"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                    >
                        Ingeniería de Software como <br className="hidden md:block" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                            Ventaja Competitiva
                        </span>
                    </motion.h2>
                    <motion.p
                        className="text-lg md:text-xl text-gray-400 max-w-[70ch] mx-auto leading-relaxed font-light"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                    >
                        Diseñamos arquitecturas resilientes y plataformas escalables para empresas que exigen rendimiento, seguridad y continuidad operativa de primer nivel.
                    </motion.p>
                </div>

                {/* Benefits Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
                    {benefits.map((benefit, index) => (
                        <motion.div
                            key={index}
                            className="bg-[#111827]/80 backdrop-blur-sm p-8 md:p-10 rounded-2xl border border-gray-800 hover:border-primary/50 transition-all duration-300 group hover:-translate-y-2 hover:shadow-[0_15px_30px_-10px_rgba(14,165,233,0.15)] relative overflow-hidden flex flex-col h-full"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
                        >
                            {/* Subtle top glow line on hover */}
                            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                            <div className="w-16 h-16 bg-gray-900/80 rounded-2xl flex items-center justify-center text-primary mb-6 shadow-inner group-hover:scale-110 group-hover:text-white group-hover:bg-primary transition-all duration-300 border border-gray-800 group-hover:border-primary">
                                <benefit.icon size={26} />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-4 group-hover:text-primary transition-colors tracking-wide">
                                {benefit.title}
                            </h3>
                            <p className="text-gray-400 leading-relaxed max-w-[65ch] flex-grow font-light">
                                {benefit.description}
                            </p>
                        </motion.div>
                    ))}
                </div>

                {/* Stats Section with Hierarchy */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 border-y border-gray-800/60 py-16 mb-20 bg-gradient-to-r from-transparent via-[#111827]/30 to-transparent">
                    {stats.map((stat, index) => (
                        <div key={index} className="text-center group">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 0.6, delay: index * 0.2, type: "spring" }}
                                className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500 mb-2 flex justify-center group-hover:from-primary group-hover:to-accent transition-all duration-500"
                            >
                                <Counter value={stat.value} suffix={stat.suffix} />
                            </motion.div>
                            <p className="text-xs md:text-sm font-bold text-gray-500 uppercase tracking-[0.2em] group-hover:text-gray-300 transition-colors duration-300 mt-4">
                                {stat.label}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Conversion Micro-CTA */}
                <motion.div
                    className="flex flex-col items-center justify-center text-center mt-12"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                >
                    <Link
                        href="#contact"
                        className="px-10 py-5 bg-primary text-white rounded-md font-semibold text-lg hover:bg-opacity-90 transition-all shadow-lg hover:shadow-primary/40 flex items-center gap-3 transform hover:-translate-y-1 mb-4"
                    >
                        Agendar Evaluación Arquitectónica <FaArrowRight className="text-sm" />
                    </Link>
                    <p className="text-sm text-gray-500 font-medium">
                        Sin costo. Analizaremos tu infraestructura actual y propondremos un roadmap de modernización.
                    </p>
                </motion.div>

            </div>
        </section>
    );
}
