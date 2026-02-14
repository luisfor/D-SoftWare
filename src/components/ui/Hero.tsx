import Link from 'next/link';
import { FaArrowRight } from 'react-icons/fa';

export default function Hero() {
    return (
        <section id="home" className="relative h-screen flex items-center justify-center bg-white dark:bg-gray-950 overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-3xl opacity-50"></div>
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent/10 rounded-full blur-3xl opacity-30"></div>
            </div>

            <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-6">
                    <span className="block">Innovación Digital</span>
                    <span className="block bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                        a tu alcance
                    </span>
                </h1>
                <p className="mt-4 text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-10">
                    Transformamos negocios con soluciones de software a medida. Diseño premium, rendimiento excepcional.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <Link
                        href="#contact"
                        className="px-8 py-4 bg-gradient-to-r from-primary to-accent text-white rounded-full font-semibold text-lg hover:opacity-90 transition-all shadow-lg hover:shadow-accent/50 flex items-center justify-center gap-2"
                    >
                        Iniciar Proyecto <FaArrowRight />
                    </Link>
                    <Link
                        href="#services"
                        className="px-8 py-4 bg-white/50 dark:bg-gray-800/50 text-gray-900 dark:text-white rounded-full font-semibold text-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all backdrop-blur-sm"
                    >
                        Nuestros Servicios
                    </Link>
                </div>
            </div>
        </section>
    );
}
