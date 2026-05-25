'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, GraduationCap } from 'lucide-react';
import SidebarItem from './SidebarItem';
import DynamicIcon from '../ui/DynamicIcon';

const navItems = [
  { icon: 'layout-dashboard', label: 'Dashboard' },
  { icon: 'book-open', label: 'Courses' },
  { icon: 'bar-chart-3', label: 'Analytics' },
  { icon: 'calendar', label: 'Schedule' },
  { icon: 'settings', label: 'Settings' },
];

interface SidebarProps {
  isMobile?: boolean;
}

export default function Sidebar({ isMobile = false }: SidebarProps) {
  const [activeItem, setActiveItem] = useState('Dashboard');
  const [isCollapsed, setIsCollapsed] = useState(false);

  // Mobile bottom bar
  if (isMobile) {
    return (
      <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-white/[0.06] bg-[#0a0a12]/90 backdrop-blur-xl md:hidden">
        <div className="flex items-center justify-around px-2 py-2">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => setActiveItem(item.label)}
              className={`relative flex flex-col items-center gap-1 rounded-xl px-3 py-2 transition-colors ${
                activeItem === item.label
                  ? 'text-violet-400'
                  : 'text-white/30'
              }`}
            >
              {activeItem === item.label && (
                <motion.div
                  layoutId="mobile-nav-indicator"
                  className="absolute inset-0 rounded-xl bg-violet-500/10 border border-violet-500/20"
                  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                />
              )}
              <DynamicIcon name={item.icon} className="relative z-10 h-5 w-5" />
              <span className="relative z-10 text-[10px] font-medium">{item.label}</span>
            </button>
          ))}
        </div>
      </nav>
    );
  }

  return (
    <motion.nav
      className="hidden md:flex sticky top-0 h-screen flex-col border-r border-white/[0.06] bg-[#0a0a12]/50 backdrop-blur-xl"
      animate={{ width: isCollapsed ? 72 : 240 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-6">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-cyan-500">
          <GraduationCap className="h-5 w-5 text-white" />
        </div>
        <AnimatePresence>
          {!isCollapsed && (
            <motion.span
              className="text-lg font-bold text-white whitespace-nowrap overflow-hidden"
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 'auto' }}
              exit={{ opacity: 0, width: 0 }}
              transition={{ duration: 0.2 }}
            >
              LearnHub
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* Navigation Items */}
      <div className="flex-1 space-y-1 px-3 py-4">
        {navItems.map((item) => (
          <SidebarItem
            key={item.label}
            icon={item.icon}
            label={item.label}
            isActive={activeItem === item.label}
            isCollapsed={isCollapsed}
            onClick={() => setActiveItem(item.label)}
            layoutId="sidebar-active-indicator"
          />
        ))}
      </div>

      {/* Collapse Button */}
      <div className="px-3 py-4">
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="flex w-full items-center justify-center rounded-xl border border-white/[0.06] bg-white/[0.03] p-2.5 text-white/40 transition-colors hover:bg-white/[0.06] hover:text-white/70"
        >
          {isCollapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
        </button>
      </div>

      {/* User avatar at bottom */}
      <div className="border-t border-white/[0.06] px-3 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 text-sm font-bold text-white">
            K
          </div>
          <AnimatePresence>
            {!isCollapsed && (
              <motion.div
                className="overflow-hidden whitespace-nowrap"
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                transition={{ duration: 0.2 }}
              >
                <p className="text-sm font-medium text-white">Kushal</p>
                <p className="text-xs text-white/40">Student</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.nav>
  );
}
