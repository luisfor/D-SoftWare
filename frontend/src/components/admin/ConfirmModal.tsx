import { motion, AnimatePresence } from 'framer-motion';
import { FaExclamationTriangle, FaCheck, FaQuestionCircle } from 'react-icons/fa';

interface ConfirmModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    title: string;
    message: React.ReactNode;
    confirmText?: string;
    cancelText?: string;
    variant?: 'danger' | 'primary' | 'success';
    isLoading?: boolean;
}

export default function ConfirmModal({
    isOpen,
    onClose,
    onConfirm,
    title,
    message,
    confirmText = 'Confirmar',
    cancelText = 'Cancelar',
    variant = 'primary',
    isLoading = false
}: ConfirmModalProps) {

    const getIcon = () => {
        switch (variant) {
            case 'danger': return <FaExclamationTriangle className="text-3xl text-red-500" />;
            case 'success': return <FaCheck className="text-3xl text-emerald-500" />;
            default: return <FaQuestionCircle className="text-3xl text-sky-500" />;
        }
    };

    const getHeaderBg = () => {
        switch (variant) {
            case 'danger': return 'bg-red-100 dark:bg-red-900/30';
            case 'success': return 'bg-emerald-100 dark:bg-emerald-900/30';
            default: return 'bg-sky-100 dark:bg-sky-900/30';
        }
    };

    const getBtnColor = () => {
        switch (variant) {
            case 'danger': return 'bg-red-500 hover:bg-red-600';
            case 'success': return 'bg-emerald-500 hover:bg-emerald-600';
            default: return 'bg-primary hover:bg-cyan-600';
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={!isLoading ? onClose : undefined}
                        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                    />

                    {/* Modal Content */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="relative w-full max-w-sm bg-white/95 dark:bg-gray-800/95 backdrop-blur-xl border border-white/20 dark:border-gray-700/50 rounded-2xl shadow-2xl overflow-hidden"
                    >
                        <div className="p-6 text-center">
                            <div className={`w-16 h-16 ${getHeaderBg()} rounded-full flex items-center justify-center mx-auto mb-4`}>
                                {getIcon()}
                            </div>

                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                                {title}
                            </h3>
                            <div className="text-gray-500 dark:text-gray-400 mb-6 text-sm">
                                {message}
                            </div>

                            <div className="flex justify-center gap-3">
                                <button
                                    onClick={onClose}
                                    disabled={isLoading}
                                    className="px-5 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors disabled:opacity-50"
                                >
                                    {cancelText}
                                </button>
                                <button
                                    onClick={onConfirm}
                                    disabled={isLoading}
                                    className={`px-5 py-2.5 text-sm font-bold text-white rounded-lg shadow-md hover:shadow-lg transition-all disabled:opacity-70 disabled:cursor-not-allowed ${getBtnColor()}`}
                                >
                                    {isLoading ? 'Procesando...' : confirmText}
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
