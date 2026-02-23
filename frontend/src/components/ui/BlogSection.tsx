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
                                className="group flex flex-col bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl dark:shadow-none dark:hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.7)] border border-gray-100 dark:border-gray-800 hover:border-gray-200 dark:hover:border-gray-700 transition-all duration-[280ms] ease-out hover:-translate-y-[6px]"
                            >
                                <div className="relative h-48 sm:h-52 overflow-hidden bg-gray-100 dark:bg-gray-950">
                                    <img
                                        src={post.featuredImage || '/hero_device_software.png'} // Fallback image
                                        alt={post.title}
                                        className="w-full h-full object-cover transition-transform duration-[300ms] ease-out group-hover:scale-[1.05]"
                                    />
                                    {/* Soft bottom gradient overlay recommended for SaaS */}
                                    <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-[280ms]"></div>
                                </div>

                                <div className="p-6 flex flex-col flex-grow">
                                    <div className="flex items-center space-x-4 text-[12.5px] font-medium text-gray-500 dark:text-gray-400 mb-3.5 tracking-wide">
                                        <span className="flex items-center gap-1.5">
                                            <FaCalendar className="opacity-70" /> {post.publishedAt ? new Date(post.publishedAt).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' }) : 'N/A'}
                                        </span>
                                        <span className="flex items-center gap-1.5">
                                            <FaUser className="opacity-70" /> {post.author ? post.author.name : 'D-Software'}
                                        </span>
                                    </div>

                                    <h3 className="text-[19px] md:text-xl font-bold text-gray-900 dark:text-gray-100 mb-3 leading-snug tracking-tight line-clamp-2 group-hover:text-primary dark:group-hover:text-cyan-400 transition-colors duration-[280ms]">
                                        <Link href={`/blog/${post.slug}`} className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm">
                                            {post.title}
                                        </Link>
                                    </h3>

                                    <p className="text-gray-600 dark:text-gray-400 text-[14.5px] leading-relaxed mb-6 line-clamp-3">
                                        {post.excerpt || 'Sin resumen disponible.'}
                                    </p>

                                    <div className="mt-auto">
                                        <Link
                                            href={`/blog/${post.slug}`}
                                            className="group/btn inline-flex items-center gap-1 text-[14.5px] font-semibold text-primary dark:text-[#00BFFF] hover:text-[#0088CC] dark:hover:text-cyan-300 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm tracking-wide"
                                        >
                                            Leer más <span className="transition-transform duration-200 ease-out group-hover/btn:translate-x-[3px] group-hover:translate-x-[3px] ml-0.5">&rarr;</span>
                                        </Link>
                                    </div>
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
