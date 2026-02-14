import Link from 'next/link';
import { FaCalendar, FaUser, FaArrowRight } from 'react-icons/fa';

// Placeholder data - in a real app this would come from a CMS or database
const blogPosts = [
    {
        id: 1,
        title: 'El Futuro del Desarrollo Web con Next.js 14',
        excerpt: 'Descubre cómo las nuevas características de Next.js están revolucionando la forma en que construimos aplicaciones web.',
        date: '10 Feb 2026',
        author: 'Luis',
        image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        slug: 'futuro-nextjs-14'
    },
    {
        id: 2,
        title: 'Ciberseguridad en la Era de la IA',
        excerpt: 'Estrategias esenciales para proteger tu infraestructura digital frente a amenazas impulsadas por inteligencia artificial.',
        date: '05 Feb 2026',
        author: 'Admin',
        image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        slug: 'ciberseguridad-ia'
    },
    {
        id: 3,
        title: 'Optimización de Bases de Datos con Sequelize',
        excerpt: 'Mejores prácticas para diseñar esquemas eficientes y consultas rápidas en MariaDB usando Sequelize ORM.',
        date: '28 Ene 2026',
        author: 'DevTeam',
        image: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        slug: 'optimizacion-sequelize'
    }
];

export default function BlogSection() {
    return (
        <section id="blog" className="py-24 bg-white dark:bg-gray-950">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                    <div className="max-w-2xl">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                            Últimas Novedades
                        </h2>
                        <p className="text-lg text-gray-600 dark:text-gray-400">
                            Explora nuestros artículos sobre tecnología, desarrollo y tendencias digitales.
                        </p>
                    </div>
                    <Link
                        href="/blog"
                        className="hidden md:inline-flex items-center font-semibold text-primary hover:text-accent transition-colors"
                    >
                        Ver todo el blog &rarr;
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {blogPosts.map((post) => (
                        <article
                            key={post.id}
                            className="group bg-gray-50 dark:bg-gray-900 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-800"
                        >
                            <div className="relative h-48 overflow-hidden">
                                {/* Image placeholder - in real app use next/image */}
                                <img
                                    src={post.image}
                                    alt={post.title}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            </div>

                            <div className="p-6">
                                <div className="flex items-center space-x-4 text-xs font-medium text-gray-500 dark:text-gray-400 mb-3">
                                    <span className="flex items-center gap-1">
                                        <FaCalendar /> {post.date}
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <FaUser /> {post.author}
                                    </span>
                                </div>

                                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 line-clamp-2 group-hover:text-primary dark:group-hover:text-accent transition-colors">
                                    <Link href={`/blog/${post.slug}`}>
                                        {post.title}
                                    </Link>
                                </h3>

                                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-3">
                                    {post.excerpt}
                                </p>

                                <Link
                                    href={`/blog/${post.slug}`}
                                    className="text-sm font-semibold text-primary hover:text-accent inline-flex items-center gap-1"
                                >
                                    Leer más &rarr;
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>

                <div className="mt-12 text-center md:hidden">
                    <Link
                        href="/blog"
                        className="inline-flex items-center px-6 py-3 border border-gray-300 dark:border-gray-700 rounded-full font-medium text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700"
                    >
                        Ver todo el blog &rarr;
                    </Link>
                </div>
            </div>
        </section>
    );
}
