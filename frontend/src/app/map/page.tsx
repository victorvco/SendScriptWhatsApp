"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Navigation, Crosshair, Plus, Minus, Layers, Users, Car, AlertTriangle } from 'lucide-react';

export default function MapPage() {
  const [showOverlay, setShowOverlay] = useState(true);

  return (
    <div className="relative h-[calc(100vh-140px)] w-full rounded-[24px] overflow-hidden border border-[#EAEFF6] shadow-[0_8px_24px_rgba(28,29,33,0.04)] bg-white">

      {/* MAP BACKGROUND (Mock) */}
      <div className="absolute inset-0 bg-[#F5F6FA] z-0 overflow-hidden">
        {/* Mock Map Texture/Grid */}
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(#EAEFF6 1px, transparent 1px)',
          backgroundSize: '24px 24px'
        }}></div>

        {/* Mock Routes & Entities */}
        <svg className="absolute inset-0 w-full h-full" style={{ filter: 'drop-shadow(0 4px 12px rgba(96,93,236,0.2))' }}>
          <path d="M 100,100 C 200,200 300,50 400,300 S 600,400 800,200" fill="transparent" stroke="#605DEC" strokeWidth="4" strokeDasharray="8 8" className="animate-pulse" />
          <circle cx="100" cy="100" r="8" fill="#605DEC" />
          <circle cx="400" cy="300" r="8" fill="#00D4FF" />
          <circle cx="800" cy="200" r="12" fill="white" stroke="#605DEC" strokeWidth="4" />
        </svg>

        {/* Mock Viatura Marker */}
        <motion.div
          animate={{ x: [400, 420, 400], y: [300, 310, 300] }}
          transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
          className="absolute top-[300px] left-[400px] -translate-x-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow-lg border-2 border-[#00D4FF] z-10"
        >
          <Car size={20} className="text-[#00D4FF]" />
        </motion.div>
      </div>

      {/* OVERLAY: Title & Stats */}
      <div className="absolute top-6 left-6 z-10 flex flex-col gap-4">
        <div className="bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-lg border border-white/50">
          <h1 className="text-xl font-black text-[#1C1D21] tracking-tight uppercase flex items-center gap-2">
            <Navigation size={24} className="text-[#605DEC]" />
            Central Tática
          </h1>
          <div className="flex gap-4 mt-3">
            <div className="flex items-center gap-1.5 text-sm font-bold text-[#6F7073]">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
              12 Online
            </div>
            <div className="flex items-center gap-1.5 text-sm font-bold text-[#6F7073]">
              <div className="w-2 h-2 rounded-full bg-rose-500"></div>
              2 Ocorrências
            </div>
          </div>
        </div>
      </div>

      {/* OVERLAY: Controls (Right side) */}
      <div className="absolute top-6 right-6 z-10 flex flex-col gap-3">
        <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-lg border border-white/50 flex flex-col overflow-hidden">
          <button className="p-3 hover:bg-[#F5F6FA] text-[#1C1D21] transition-colors border-b border-[#EAEFF6]">
            <Layers size={20} />
          </button>
          <button className="p-3 hover:bg-[#F5F6FA] text-[#1C1D21] transition-colors border-b border-[#EAEFF6]">
            <Plus size={20} />
          </button>
          <button className="p-3 hover:bg-[#F5F6FA] text-[#1C1D21] transition-colors border-b border-[#EAEFF6]">
            <Minus size={20} />
          </button>
          <button className="p-3 hover:bg-[#F5F6FA] text-[#1C1D21] transition-colors">
            <Crosshair size={20} />
          </button>
        </div>
      </div>

      {/* OVERLAY: Info Panel (Bottom/Side) */}
      <AnimatePresence>
        {showOverlay && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="absolute bottom-6 left-6 right-6 lg:right-auto lg:w-[400px] z-10"
          >
            <div className="bg-white/90 backdrop-blur-md rounded-[24px] p-5 shadow-[0_12px_40px_rgba(28,29,33,0.12)] border border-white/50">
               <div className="flex justify-between items-start mb-4">
                 <div>
                   <h3 className="text-sm font-bold text-[#6F7073] uppercase tracking-wider mb-1">Status da Viatura</h3>
                   <p className="text-xl font-black text-[#1C1D21]">VTR-204 Alfa</p>
                 </div>
                 <span className="px-3 py-1 bg-emerald-100 text-emerald-600 text-xs font-bold rounded-full uppercase tracking-wider">
                   Em Rota
                 </span>
               </div>

               <div className="space-y-3">
                 <div className="flex items-center gap-3 p-3 bg-[#F5F6FA] rounded-xl">
                   <Users size={18} className="text-[#605DEC]" />
                   <div>
                     <p className="text-xs font-bold text-[#6F7073] uppercase">Agente Responsável</p>
                     <p className="text-sm font-bold text-[#1C1D21]">Sgt. Oliveira</p>
                   </div>
                 </div>
                 <div className="flex items-center gap-3 p-3 bg-[#F5F6FA] rounded-xl">
                   <MapPin size={18} className="text-[#00D4FF]" />
                   <div>
                     <p className="text-xs font-bold text-[#6F7073] uppercase">Último Checkpoint</p>
                     <p className="text-sm font-bold text-[#1C1D21]">Setor Norte - 14:32</p>
                   </div>
                 </div>
               </div>

               <div className="mt-5 flex gap-3">
                 <button className="flex-1 bg-[#605DEC] hover:bg-[#4E4AC8] text-white py-2.5 rounded-xl text-sm font-bold uppercase tracking-wider transition-colors shadow-md">
                   Detalhes
                 </button>
                 <button className="px-4 bg-rose-50 hover:bg-rose-100 text-rose-500 rounded-xl transition-colors">
                   <AlertTriangle size={20} />
                 </button>
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
