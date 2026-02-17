import Link from 'next/link';
import { FaCalendar, FaUser, FaArrowRight } from 'react-icons/fa';

interface Article {
    id: number;
    title: string;
    slug: string;
    excerpt: string;
    featuredImage: string;
    publishedAt: string;
    author: { name: string };
    categoryData: { name: string };
}

async function getRecentArticles(): Promise<Article[]> {
    try {
        // Use internal URL for server-side fetch, or public if cleaner. 
        // Assuming backend is on 3001.
        const res = await fetch('http://localhost:3001/api/articles?limit=3&status=published', {
            next: { revalidate: 60 }, // ISR: Revalidate every 60 seconds
        });

        if (!res.ok) {
            console.error('Failed to fetch articles:', res.statusText);
            return [];
        }

        return res.json();
    } catch (error) {
        console.error('Error fetching articles:', error);
        return [];
    }
}

export default async function BlogSection() {
    const articles = await getRecentArticles();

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
                    {articles.length > 0 ? (
                        articles.map((post) => (
                            <article
                                key={post.id}
                                className="group bg-gray-50 dark:bg-gray-900 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-800"
                            >
                                <div className="relative h-48 overflow-hidden">
                                    <img
                                        src={post.featuredImage || '/hero_device_software.png'} // Fallback image
                                        alt={post.title}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                </div>

                                <div className="p-6">
                                    <div className="flex items-center space-x-4 text-xs font-medium text-gray-500 dark:text-gray-400 mb-3">
                                        <span className="flex items-center gap-1">
                                            <FaCalendar /> {post.publishedAt ? new Date(post.publishedAt).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' }) : 'N/A'}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <FaUser /> {post.author ? post.author.name : 'D-Software'}
                                        </span>
                                    </div>

                                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 line-clamp-2 group-hover:text-primary dark:group-hover:text-accent transition-colors">
                                        <Link href={`/blog/${post.slug}`}>
                                            {post.title}
                                        </Link>
                                    </h3>

                                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-3">
                                        {post.excerpt || 'Sin resumen disponible.'}
                                    </p>

                                    <Link
                                        href={`/blog/${post.slug}`}
                                        className="text-sm font-semibold text-primary hover:text-accent inline-flex items-center gap-1"
                                    >
                                        Leer más &rarr;
                                    </Link>
                                </div>
                            </article>
                        ))
                    ) : (
                        <div className="col-span-1 md:col-span-2 lg:col-span-3 text-center py-12">
                            <p className="text-gray-500 dark:text-gray-400 text-lg">
                                Pronto publicaremos nuevas novedades.
                            </p>
                        </div>
                    )}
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
