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

export default function LoginPage() {
    const router = useRouter();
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
            const response = await api.post('/auth/login', data);
            const { token, user } = response.data;

            // Store token and redirect
            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify(user));
            // Set a cookie for middleware (optional, but good for server components)
            document.cookie = `token=${token}; path=/; max-age=28800; SameSite=Strict`;

            router.push('/admin/dashboard');
        } catch (err: any) {
            setError(err.response?.data?.message || 'Error al iniciar sesión');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#0F172A] relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
                <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-[100px]" />
            </div>

            <div className="bg-white/5 backdrop-blur-xl p-8 rounded-2xl shadow-2xl w-full max-w-md border border-white/10 relative z-10">
                <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-gradient-to-tr from-primary to-blue-400 rounded-full flex items-center justify-center mx-auto mb-4 text-white text-2xl shadow-lg shadow-primary/20">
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
