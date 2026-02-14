import {
    FaFigma, FaLaptopCode, FaMobileAlt, FaGamepad, FaArrowRight,
    FaShoppingCart, FaLayerGroup, FaSearch, FaServer, FaShieldAlt,
    FaReact, FaNodeJs, FaWordpress, FaStripe, FaDocker, FaLock, FaGoogle, FaDatabase, FaCode
} from 'react-icons/fa';
import { SiNextdotjs, SiTailwindcss, SiPostgresql, SiGraphql, SiCloudflare, SiStrapi, SiSanity, SiExpress, SiMariadb, SiSequelize } from 'react-icons/si';

const services = [
    {
        title: 'Web Apps Full Stack',
        description: 'Aplicaciones robustas de principio a fin. React y Next.js en el frontend, respaldados por un backend potente en Node.js.',
        icon: FaLaptopCode,
        stack: [
            { name: 'React', icon: FaReact },
            { name: 'Next.js', icon: SiNextdotjs },
            { name: 'Node.js', icon: FaNodeJs },
            { name: 'Express', icon: SiExpress },
        ]
    },
    {
        title: 'Backend & Bases de Datos',
        description: 'Construimos el motor que impulsa tu web. Arquitecturas de datos optimizadas para la velocidad y el crecimiento de tu empresa.',
        icon: FaServer,
        stack: [
            { name: 'MariaDB', icon: SiMariadb },
            { name: 'PostgreSQL', icon: SiPostgresql },
            { name: 'Sequelize', icon: SiSequelize },
            { name: 'API REST', icon: FaCode },
        ]
    },
    {
        title: 'E-commerce a Medida',
        description: 'Tiendas online de alto rendimiento. Pasarelas de pago seguras, gestión de inventario y optimización para la conversión de ventas 24/7.',
        icon: FaShoppingCart,
        stack: [
            { name: 'Stripe', icon: FaStripe },
            { name: 'WooCommerce', icon: FaWordpress },
            { name: 'API REST', icon: FaCode },
        ]
    },
    {
        title: 'CMS Personalizados',
        description: 'Gestión de contenido sin dolor. Paneles de administración intuitivos y potentes adaptados al flujo de trabajo exacto de tu equipo editorial.',
        icon: FaLayerGroup,
        stack: [
            { name: 'WordPress', icon: FaWordpress },
            { name: 'Strapi', icon: SiStrapi },
            { name: 'Sanity', icon: SiSanity },
        ]
    },
    {
        title: 'SEO Técnico Avanzado',
        description: 'Visibilidad orgánica garantizada. Optimizamos la estructura, velocidad y metadatos para que Google ame tu sitio tanto como tus usuarios.',
        icon: FaSearch,
        stack: [
            { name: 'Google', icon: FaGoogle },
            { name: 'Lighthouse', icon: FaSearch },
            { name: 'Schema', icon: FaCode },
        ]
    },
    {
        title: 'Ciberseguridad Web',
        description: 'Protección proactiva. Implementamos cabeceras de seguridad, encriptación SSL y firewalls para blindar tus aplicaciones contra ataques.',
        icon: FaShieldAlt,
        stack: [
            { name: 'Cloudflare', icon: SiCloudflare },
            { name: 'SSL/TLS', icon: FaLock },
            { name: 'OWASP', icon: FaShieldAlt },
        ]
    },
];

const comingSoon = [
    {
        title: 'Apps Móviles',
        description: 'Soluciones nativas e híbridas de alto rendimiento para iOS y Android.',
        icon: FaMobileAlt,
    },
    {
        title: 'Videojuegos',
        description: 'Experiencias interactivas inmersivas y entretenimiento digital de vanguardia.',
        icon: FaGamepad,
    },
];

export default function Services() {
    return (
        <section id="services" className="py-24 bg-[#0B1120] relative overflow-hidden">
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-[#0B1120] to-[#0B1120]"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Active Services */}
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                        Ecosistema Web de <span className="text-[#00BFFF]">Alto Nivel</span>
                    </h2>
                    <p className="text-lg text-gray-400 max-w-2xl mx-auto">
                        Soluciones Full Stack diseñadas para escalar tu negocio.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:border-[#00BFFF]/50 transition-all duration-300 group hover:shadow-2xl hover:shadow-[#00BFFF]/10 flex flex-col relative overflow-hidden"
                        >
                            {/* Hover Glow Background */}
                            <div className="absolute inset-0 bg-[#00BFFF]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

                            <div className="w-16 h-16 bg-[#00BFFF]/20 rounded-2xl flex items-center justify-center text-[#00BFFF] mb-6 group-hover:scale-110 transition-transform duration-300 relative z-10">
                                <service.icon size={32} />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3 relative z-10">
                                {service.title}
                            </h3>
                            <p className="text-gray-400 leading-relaxed mb-6 flex-grow text-sm relative z-10">
                                {service.description}
                            </p>

                            {/* Tech Stack Pills */}
                            <div className="mb-8 flex flex-wrap gap-2 relative z-10">
                                {service.stack.map((tech, idx) => (
                                    <span key={idx} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0B1120]/80 border border-[#00BFFF]/30 text-[#00BFFF] text-xs font-medium backdrop-blur-md hover:bg-[#00BFFF]/10 transition-colors">
                                        <tech.icon className="text-[10px]" />
                                        {tech.name}
                                    </span>
                                ))}
                            </div>

                            {/* WhatsApp Quote Button */}
                            <a
                                href={`https://wa.me/573160437913?text=Hola,%20me%20interesa%20solicitar%20una%20cotización%20para%20un%20servicio%20de%20*${service.title}*`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-[#00BFFF] to-cyan-400 text-white font-bold hover:shadow-lg hover:shadow-[#00BFFF]/25 transition-all duration-300 flex items-center justify-center gap-2 uppercase tracking-wide transform active:scale-95 relative z-10 mt-auto text-center"
                            >
                                Cotizar Proyecto <FaArrowRight className="text-sm" />
                            </a>
                        </div>
                    ))}
                </div>

                {/* Coming Soon Section */}
                <div className="relative pt-10 border-t border-white/5">
                    <div className="text-center mb-12">
                        <span className="inline-block py-1 px-3 rounded-full bg-white/5 border border-white/10 text-[#00BFFF] text-xs font-bold uppercase tracking-widest mb-4">
                            Roadmap 2026
                        </span>
                        <h3 className="text-2xl md:text-4xl font-bold text-gray-300">
                            Explorando Nuevas Fronteras
                        </h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto opacity-70 hover:opacity-100 transition-opacity duration-500">
                        {comingSoon.map((item, index) => (
                            <div
                                key={index}
                                className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/5 hover:border-white/20 transition-all duration-300 flex items-center gap-6 group relative overflow-hidden"
                            >
                                {/* "Muy Pronto" Badge */}
                                <div className="absolute top-4 right-4 bg-[#0B1120] text-gray-500 text-[10px] font-bold px-2 py-1 rounded border border-white/10">
                                    MUY PRONTO
                                </div>

                                <div className="w-14 h-14 bg-white/5 rounded-xl flex items-center justify-center text-gray-500 group-hover:text-[#00BFFF] transition-colors duration-300">
                                    <item.icon size={24} />
                                </div>
                                <div>
                                    <h4 className="text-xl font-bold text-gray-300 mb-2 group-hover:text-white transition-colors">
                                        {item.title}
                                    </h4>
                                    <p className="text-gray-500 text-sm leading-relaxed group-hover:text-gray-400 transition-colors">
                                        {item.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
