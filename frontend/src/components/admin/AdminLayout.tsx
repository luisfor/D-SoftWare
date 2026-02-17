import Sidebar from './Sidebar';

interface AdminLayoutProps {
    children: React.ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
            {/* Boxed Layout Wrapper to match Navbar Width */}
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row min-h-screen shadow-xl bg-white dark:bg-gray-900">
                <Sidebar />

                {/* Main Content Area */}
                <main className="flex-1 w-full pt-16 md:pt-0">
                    {/* pt-16 accounts for mobile header height */}
                    <div className="p-4 md:p-8 w-full">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}
