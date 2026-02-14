"use client";

import { motion } from "framer-motion";
import { FaLock, FaCircle } from 'react-icons/fa';

export default function TopBar() {
    return (
        <motion.div
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="hidden md:block w-full bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-300 z-50 relative"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-10 flex justify-between items-center text-xs font-medium">
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                        <FaLock className="text-primary" />
                        <span>Estamos legalmente constituidos con número de NIT: 900.000.000-1</span>
                    </div>
                    <div className="flex gap-2 text-base">
                        <span title="Colombia">🇨🇴</span>
                        <span title="México">🇲🇽</span>
                        <span title="España">🇪🇸</span>
                        <span title="USA">🇺🇸</span>
                    </div>
                </div>

                <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2">
                        <FaCircle className="text-green-500 text-[10px]" />
                        <span className="text-gray-900 dark:text-white">Servicio al cliente: <span className="font-bold">3160437913</span></span>
                    </div>
                    <div className="flex gap-4 border-l border-gray-200 dark:border-gray-700 pl-4">
                        <a href="/refer" className="hover:text-primary transition-colors">¡REFIERE Y GANA!</a>
                        <a href="#about" className="hover:text-primary transition-colors">NOSOTROS</a>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
