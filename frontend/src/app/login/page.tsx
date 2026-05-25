"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { Mail, Lock, ShieldCheck, ChevronRight } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [role, setRole] = useState<'super' | 'supervisor' | 'rondante'>('super');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Mock login delay
    setTimeout(() => {
      setIsLoading(false);
      router.push('/dashboard');
    }, 1000);
  };

  const containerVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const }
    }
  };

  return (
    <div className="min-h-screen w-full flex bg-[#F5F6FA] relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-[#605DEC]/10 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#00D4FF]/10 rounded-full blur-[80px] pointer-events-none" />

      {/* Left side - Branding (Desktop only) */}
      <div className="hidden lg:flex flex-1 flex-col justify-center px-20 relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 rounded-2xl bg-[#605DEC] text-white flex items-center justify-center text-3xl font-black shadow-[0_8px_30px_rgba(96,93,236,0.3)]">
              R
            </div>
            <h1 className="text-4xl font-black text-[#1C1D21] tracking-wider uppercase">RONDA ON</h1>
          </div>
          <h2 className="text-5xl font-extrabold text-[#1C1D21] leading-tight mb-6 tracking-tight">
            Inteligência <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#605DEC] to-[#00D4FF]">
              Operacional
            </span>
          </h2>
          <p className="text-lg text-[#6F7073] max-w-md font-medium leading-relaxed">
            Plataforma premium de gestão tática. Controle total de rondas, veículos e ocorrências em tempo real.
          </p>
        </motion.div>
      </div>

      {/* Right side - Login Form */}
      <div className="flex-1 flex items-center justify-center p-6 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="w-full max-w-md bg-white/80 backdrop-blur-xl p-8 rounded-[24px] shadow-[0_8px_32px_rgba(28,29,33,0.08)] border border-white/50"
        >
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center justify-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-[#605DEC] text-white flex items-center justify-center text-xl font-black shadow-lg">
              R
            </div>
            <h1 className="text-2xl font-black text-[#1C1D21] tracking-wider uppercase">RONDA ON</h1>
          </div>

          <div className="text-center mb-8">
            <h3 className="text-2xl font-extrabold text-[#1C1D21] mb-2 tracking-tight">Acesso ao Sistema</h3>
            <p className="text-sm text-[#6F7073] font-medium">Insira suas credenciais para continuar</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            {/* Role Selection Mock */}
            <div className="flex bg-[#F5F6FA] p-1 rounded-2xl mb-6">
              {(['super', 'supervisor', 'rondante'] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRole(r)}
                  className={`flex-1 py-2 text-xs font-bold uppercase tracking-wider rounded-xl transition-all duration-300 ${
                    role === r
                      ? 'bg-white text-[#605DEC] shadow-sm'
                      : 'text-[#6F7073] hover:text-[#1C1D21]'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-[#1C1D21] uppercase tracking-wider ml-1">E-mail</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6F7073]" size={20} />
                <input
                  type="email"
                  required
                  placeholder="seu@email.com"
                  className="w-full h-14 pl-12 pr-4 bg-[#F5F6FA] border border-transparent focus:border-[#605DEC]/30 rounded-[16px] text-[#1C1D21] placeholder-[#6F7073] focus:outline-none focus:ring-4 focus:ring-[#605DEC]/10 transition-all font-medium"
                />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between items-center ml-1">
                 <label className="text-xs font-bold text-[#1C1D21] uppercase tracking-wider">Senha</label>
                 <a href="#" className="text-xs font-bold text-[#605DEC] hover:text-[#00D4FF] transition-colors">ESQUECEU?</a>
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6F7073]" size={20} />
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  className="w-full h-14 pl-12 pr-4 bg-[#F5F6FA] border border-transparent focus:border-[#605DEC]/30 rounded-[16px] text-[#1C1D21] placeholder-[#6F7073] focus:outline-none focus:ring-4 focus:ring-[#605DEC]/10 transition-all font-medium"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full h-14 mt-8 bg-[#605DEC] hover:bg-[#4E4AC8] text-white font-bold uppercase tracking-wider rounded-[16px] transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_4px_14px_rgba(96,93,236,0.3)] hover:shadow-[0_6px_20px_rgba(96,93,236,0.4)] disabled:opacity-70 disabled:cursor-not-allowed group"
            >
              {isLoading ? (
                <span className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
              ) : (
                <>
                  <ShieldCheck size={20} />
                  ACESSAR PLATAFORMA
                  <ChevronRight size={18} className="opacity-0 group-hover:opacity-100 -ml-4 group-hover:ml-0 transition-all duration-300" />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-xs text-[#6F7073] font-medium flex items-center justify-center gap-1">
              <ShieldCheck size={14} className="text-[#00D4FF]" />
              Protegido por criptografia de ponta a ponta
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
