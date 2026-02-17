'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import api from '@/lib/api';
import { FaLock } from 'react-icons/fa';

const loginSchema = z.object({
    email: z.string().email('Email inválido'),
    password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
});

type LoginFormData = z.infer<typeof loginSchema>;

import { useAuth } from '@/context/AuthContext';
import axios from 'axios';
import { toast } from 'react-hot-toast';
// ... imports

export default function LoginPage() {
    const router = useRouter();
    const { login } = useAuth(); // Use auth context
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema),
    });

    const onSubmit = async (data: LoginFormData) => {
        setIsLoading(true);
        setError('');
        try {
            console.log('Login Page: Sending request to API...');
            // Call Next.js Proxy instead of direct backend
            const response = await axios.post('/api/auth/login', {
                email: data.email,
                password: data.password,
            });

            const { token, user } = response.data;
            login(token, user);
            toast.success('¡Bienvenido de nuevo!');
            // router.push is handled in context
        } catch (error: any) {
            console.error('Login error:', error);
            const message = error.response?.data?.message || 'Error al iniciar sesión';
            toast.error(message);
            setError(message); // Show persistent error in UI box
        } finally {
            setIsLoading(false);
        };
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#0F172A] relative overflow-hidden">
            {/* Background Effects */}
            {/* Background Image */}
            <div
                className="absolute top-0 left-0 w-full h-full z-0 bg-cover bg-center blur-[6px] scale-[1.02]" // Added blur and slight scale to avoid edge bleeding
                style={{ backgroundImage: "url('/login-bg-v2.png')" }}
            >
                <div className="absolute inset-0 bg-black/60" /> {/* Darkened overlay significantly */}
            </div>

            <div className="bg-[#0f172a]/80 backdrop-blur-2xl p-8 rounded-2xl shadow-2xl w-full max-w-md border border-white/10 relative z-10 mx-4">
                <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-gradient-to-tr from-primary to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 text-white text-2xl shadow-lg shadow-primary/30 ring-4 ring-primary/20">
                        <FaLock />
                    </div>
                    <h1 className="text-2xl font-bold text-white tracking-tight">Acceso Administrativo</h1>
                    <p className="text-sm text-gray-400 mt-2">Gestión D-Software</p>
                </div>

                {error && (
                    <div className="bg-red-500/10 border border-red-500/20 text-red-200 p-3 rounded-lg mb-6 text-sm text-center">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1.5 ml-1">
                            Correo Electrónico
                        </label>
                        <input
                            {...register('email')}
                            type="email"
                            className="w-full px-4 py-3 rounded-xl border border-white/10 bg-black/20 text-white placeholder-gray-500 focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none"
                            placeholder="nombre@dsoftware.com"
                        />
                        {errors.email && (
                            <p className="text-red-400 text-xs mt-1 ml-1">{errors.email.message}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1.5 ml-1">
                            Contraseña
                        </label>
                        <input
                            {...register('password')}
                            type="password"
                            className="w-full px-4 py-3 rounded-xl border border-white/10 bg-black/20 text-white placeholder-gray-500 focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none"
                            placeholder="••••••••"
                        />
                        {errors.password && (
                            <p className="text-red-400 text-xs mt-1 ml-1">{errors.password.message}</p>
                        )}
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full py-3.5 rounded-xl bg-gradient-to-r from-primary to-blue-500 hover:from-blue-400 hover:to-primary text-white font-bold shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                    >
                        {isLoading ? (
                            <span className="flex items-center justify-center gap-2">
                                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                Verificando...
                            </span>
                        ) : 'Iniciar Sesión'}
                    </button>

                    <div className="text-center mt-6">
                        <button type="button" onClick={() => router.push('/')} className="text-xs text-gray-500 hover:text-gray-300 transition-colors">
                            ← Volver al sitio principal
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
