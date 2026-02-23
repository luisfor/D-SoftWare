import Link from 'next/link';

interface BlogContactButtonProps {
    postTitle: string;
}

export default function BlogContactButton({ postTitle }: BlogContactButtonProps) {
    return (
        <Link
            href="/#contact"
            aria-label={`Contactar a D-Software sobre el artículo: ${postTitle}`}
            className="bg-white text-gray-900 px-8 py-3.5 rounded-xl font-bold text-[14px] shadow-sm hover:shadow-lg hover:bg-gray-50 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/50 w-full sm:w-auto inline-block text-center"
        >
            Contáctanos
        </Link>
    );
}
