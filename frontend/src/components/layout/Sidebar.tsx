"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Map as MapIcon,
  LayoutDashboard,
  ShieldAlert,
  Car,
  Settings,
  Menu,
  X,
  UserCircle2,
  ChevronRight
} from 'lucide-react';

const MENU_ITEMS = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
  { icon: MapIcon, label: 'Mapa Operacional', path: '/map' },
  { icon: ShieldAlert, label: 'Ocorrências', path: '/occurrences' },
  { icon: Car, label: 'Veículos', path: '/vehicles' },
  { icon: Settings, label: 'Configurações', path: '/settings' },
];

export const Sidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const toggleSidebar = () => setIsCollapsed(!isCollapsed);
  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  const desktopSidebarVariants = {
    expanded: { width: '280px' },
    collapsed: { width: '88px' },
  };

  const navItemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: i * 0.05,
        duration: 0.3,
      },
    }),
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-white border-r border-[#EAEFF6] shadow-sm">
      {/* Logo & Toggle */}
      <div className="flex items-center justify-between h-[72px] px-6 border-b border-[#EAEFF6]">
        <motion.div
          initial={false}
          animate={{ opacity: isCollapsed ? 0 : 1 }}
          transition={{ duration: 0.2 }}
          className={`flex items-center gap-3 font-black text-xl text-[#1C1D21] tracking-wider uppercase ${isCollapsed ? 'hidden' : 'block'}`}
        >
          <div className="w-8 h-8 rounded-lg bg-[#605DEC] text-white flex items-center justify-center text-sm shadow-md">
            R
          </div>
          RONDA ON
        </motion.div>
        {isCollapsed && (
          <div className="w-8 h-8 rounded-lg bg-[#605DEC] text-white flex items-center justify-center text-sm mx-auto shadow-md">
            R
          </div>
        )}
        <button
          onClick={toggleSidebar}
          className="hidden md:flex items-center justify-center p-2 rounded-full hover:bg-[#F5F6FA] text-[#6F7073] transition-colors"
        >
          {isCollapsed ? <ChevronRight size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 py-6 px-4 flex flex-col gap-2 overflow-y-auto">
        {MENU_ITEMS.map((item, i) => {
          const isActive = pathname === item.path;
          return (
            <motion.div
              key={item.path}
              custom={i}
              initial="hidden"
              animate="visible"
              variants={navItemVariants}
            >
              <Link href={item.path}>
                <div
                  className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 group
                    ${isActive
                      ? 'bg-[#605DEC] text-white shadow-md'
                      : 'text-[#6F7073] hover:bg-[#F5F6FA] hover:text-[#1C1D21]'
                    }
                  `}
                >
                  <item.icon size={22} className={isActive ? 'text-white' : 'text-[#605DEC] opacity-70 group-hover:opacity-100'} />
                  {!isCollapsed && (
                    <span className="font-semibold text-sm tracking-wide">
                      {item.label}
                    </span>
                  )}
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>

      {/* User Profile Summary */}
      <div className="p-4 border-t border-[#EAEFF6]">
        <div className={`flex items-center gap-3 p-3 rounded-xl bg-[#F5F6FA] ${isCollapsed ? 'justify-center' : ''}`}>
          <UserCircle2 size={32} className="text-[#1C1D21]" />
          {!isCollapsed && (
            <div className="flex flex-col">
              <span className="font-bold text-sm text-[#1C1D21]">Admin User</span>
              <span className="text-xs text-[#6F7073] font-medium">SUPER</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Header Trigger */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-white border-b border-[#EAEFF6] z-40 flex items-center justify-between px-4">
        <div className="flex items-center gap-2 font-black text-lg text-[#1C1D21]">
           <div className="w-8 h-8 rounded-lg bg-[#605DEC] text-white flex items-center justify-center text-sm shadow-md">
            R
          </div>
          RONDA ON
        </div>
        <button onClick={toggleMobileMenu} className="p-2 text-[#1C1D21]">
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Desktop Sidebar */}
      <motion.div
        initial="expanded"
        animate={isCollapsed ? 'collapsed' : 'expanded'}
        variants={desktopSidebarVariants}
        className="hidden md:block h-screen fixed top-0 left-0 z-30 transition-all duration-300 ease-in-out"
      >
        <SidebarContent />
      </motion.div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="md:hidden fixed inset-0 bg-[#1C1D21]/50 z-40 backdrop-blur-sm"
              onClick={toggleMobileMenu}
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="md:hidden fixed top-0 left-0 bottom-0 w-[280px] z-50"
            >
              <SidebarContent />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
