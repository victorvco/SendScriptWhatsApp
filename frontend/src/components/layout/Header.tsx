"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Bell, Search, Info } from 'lucide-react';

export const Header = () => {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="h-[72px] bg-white/80 backdrop-blur-md border-b border-[#EAEFF6] sticky top-0 z-20 flex items-center justify-between px-6 md:px-8 mt-16 md:mt-0"
    >
      {/* Search Bar */}
      <div className="flex-1 max-w-md hidden md:flex items-center">
        <div className="relative w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6F7073]" size={18} />
          <input
            type="text"
            placeholder="Buscar viaturas, rondantes, ocorrências..."
            className="w-full h-11 pl-11 pr-4 bg-[#F5F6FA] border-none rounded-[16px] text-sm text-[#1C1D21] placeholder-[#6F7073] focus:outline-none focus:ring-2 focus:ring-[#605DEC]/30 transition-all font-medium"
          />
        </div>
      </div>

      <div className="flex-1 md:hidden">
        {/* Placeholder for mobile balance */}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-4">
        <button className="relative p-2.5 rounded-full hover:bg-[#F5F6FA] text-[#6F7073] transition-colors">
          <Bell size={22} />
          <span className="absolute top-2 right-2.5 w-2 h-2 bg-[#605DEC] rounded-full ring-2 ring-white"></span>
        </button>
        <button className="p-2.5 rounded-full hover:bg-[#F5F6FA] text-[#6F7073] transition-colors hidden sm:block">
          <Info size={22} />
        </button>
      </div>
    </motion.header>
  );
};
