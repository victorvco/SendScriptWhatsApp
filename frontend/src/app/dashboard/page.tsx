"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, Users, Car, TrendingUp, Clock, MapPin } from 'lucide-react';

const STATS = [
  { label: 'Ocorrências Ativas', value: '12', icon: ShieldAlert, color: 'text-rose-500', bg: 'bg-rose-50' },
  { label: 'Rondantes Online', value: '48', icon: Users, color: 'text-[#605DEC]', bg: 'bg-[#605DEC]/10' },
  { label: 'Veículos em Rota', value: '34', icon: Car, color: 'text-[#00D4FF]', bg: 'bg-[#00D4FF]/10' },
  { label: 'Produtividade Geral', value: '92%', icon: TrendingUp, color: 'text-emerald-500', bg: 'bg-emerald-50' },
];

export default function DashboardPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring' as const, stiffness: 300, damping: 24 }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-black text-[#1C1D21] tracking-tight uppercase">Visão Geral</h1>
          <p className="text-sm font-medium text-[#6F7073] mt-1">Monitoramento operacional em tempo real</p>
        </div>
        <button className="hidden sm:flex bg-[#605DEC] hover:bg-[#4E4AC8] text-white px-5 py-2.5 rounded-[12px] font-bold text-sm tracking-wider shadow-[0_4px_14px_rgba(96,93,236,0.2)] transition-all items-center gap-2">
           GERAR RELATÓRIO
        </button>
      </div>

      {/* KPI Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {STATS.map((stat, i) => (
          <motion.div
            key={i}
            variants={itemVariants}
            className="bg-white p-6 rounded-[24px] shadow-[0_8px_24px_rgba(28,29,33,0.04)] border border-[#EAEFF6] relative overflow-hidden group hover:shadow-[0_12px_32px_rgba(28,29,33,0.08)] transition-all duration-300"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-bold text-[#6F7073] uppercase tracking-wider mb-2">{stat.label}</p>
                <h3 className="text-4xl font-black text-[#1C1D21]">{stat.value}</h3>
              </div>
              <div className={`p-3 rounded-2xl ${stat.bg} ${stat.color} group-hover:scale-110 transition-transform duration-300`}>
                <stat.icon size={24} />
              </div>
            </div>
            {/* Decorative line */}
            <div className={`absolute bottom-0 left-0 h-1 w-0 group-hover:w-full transition-all duration-500 bg-current ${stat.color}`} style={{ backgroundColor: 'currentColor' }} />
          </motion.div>
        ))}
      </motion.div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
        {/* Placeholder Map/Graph Area */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="lg:col-span-2 bg-white rounded-[24px] p-6 shadow-[0_8px_24px_rgba(28,29,33,0.04)] border border-[#EAEFF6] min-h-[400px] flex flex-col"
        >
          <div className="flex justify-between items-center mb-6">
             <h2 className="text-lg font-black text-[#1C1D21] tracking-wide uppercase">Atividade em Tempo Real</h2>
             <span className="flex items-center gap-2 text-xs font-bold text-emerald-500 bg-emerald-50 px-3 py-1.5 rounded-full">
               <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
               AO VIVO
             </span>
          </div>
          {/* Mock Map Area */}
          <div className="flex-1 bg-[#F5F6FA] rounded-2xl border-2 border-dashed border-[#EAEFF6] flex items-center justify-center relative overflow-hidden">
             <div className="text-center">
               <MapPin size={48} className="mx-auto text-[#605DEC]/30 mb-4" />
               <p className="text-sm font-bold text-[#6F7073] uppercase tracking-wider">Mapa Interativo Integrado</p>
               <p className="text-xs text-[#6F7073]/70 mt-2">Visão global de rotas e viaturas</p>
             </div>
             {/* Decorative abstract elements */}
             <div className="absolute top-10 left-10 w-32 h-32 bg-[#605DEC]/5 rounded-full blur-xl"></div>
             <div className="absolute bottom-10 right-10 w-40 h-40 bg-[#00D4FF]/5 rounded-full blur-xl"></div>
          </div>
        </motion.div>

        {/* Recent Activity List */}
        <motion.div
           initial={{ opacity: 0, x: 20 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ delay: 0.5, duration: 0.5 }}
           className="bg-white rounded-[24px] p-6 shadow-[0_8px_24px_rgba(28,29,33,0.04)] border border-[#EAEFF6]"
        >
           <h2 className="text-lg font-black text-[#1C1D21] tracking-wide uppercase mb-6">Últimas Ocorrências</h2>
           <div className="space-y-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex gap-4 p-4 rounded-[16px] hover:bg-[#F5F6FA] transition-colors cursor-pointer group">
                  <div className={`mt-1 w-2 h-2 rounded-full flex-shrink-0 ${i === 1 ? 'bg-rose-500' : 'bg-[#00D4FF]'}`} />
                  <div>
                    <p className="text-sm font-bold text-[#1C1D21] group-hover:text-[#605DEC] transition-colors">
                      {i === 1 ? 'Suspeita de Invasão - Setor Sul' : `Checkpoint Concluído - Rota ${i}A`}
                    </p>
                    <div className="flex items-center gap-3 mt-1.5 text-xs font-medium text-[#6F7073]">
                      <span className="flex items-center gap-1"><Clock size={12} /> {i * 10} min atrás</span>
                      <span>•</span>
                      <span>Viatura {200 + i}</span>
                    </div>
                  </div>
                </div>
              ))}
           </div>
           <button className="w-full mt-6 py-3 text-sm font-bold text-[#605DEC] bg-[#605DEC]/5 hover:bg-[#605DEC]/10 rounded-xl transition-colors uppercase tracking-wider">
             Ver Todas
           </button>
        </motion.div>
      </div>
    </div>
  );
}
