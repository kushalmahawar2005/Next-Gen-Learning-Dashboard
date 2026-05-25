'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, GraduationCap } from 'lucide-react';
import SidebarItem from './SidebarItem';
import DynamicIcon from '../ui/DynamicIcon';
import { useNavigation, Page } from '@/context/NavigationContext';
import { useState } from 'react';

const navItems: { icon: string; label: Page }[] = [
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
  const { activePage, setActivePage } = useNavigation();
  const [isCollapsed, setIsCollapsed] = useState(false);

  if (isMobile) {
    return (
      <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-white/[0.05] bg-[#080808]/95 backdrop-blur-xl md:hidden">
        <div className="flex items-center justify-around px-2 py-2">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => setActivePage(item.label)}
              className={`relative flex flex-col items-center gap-1 rounded-xl px-3 py-2 transition-colors ${
                activePage === item.label
                  ? 'text-white'
                  : 'text-white/25'
              }`}
            >
              {activePage === item.label && (
                <motion.div
                  layoutId="mobile-nav-indicator"
                  className="absolute inset-0 rounded-xl bg-white/[0.06] border border-white/[0.05]"
                  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                />
              )}
              <DynamicIcon name={item.icon} className="relative z-10 h-[18px] w-[18px]" />
              <span className="relative z-10 text-[10px] font-medium">{item.label}</span>
            </button>
          ))}
        </div>
      </nav>
    );
  }

  return (
    <motion.nav
      className="hidden md:flex sticky top-0 h-screen flex-col border-r border-white/[0.05] bg-[#080808]/60 backdrop-blur-xl"
      animate={{ width: isCollapsed ? 68 : 220 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
    >
      <div className="flex items-center gap-3 px-4 py-6">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] border border-white/[0.05]">
          <GraduationCap className="h-4 w-4 text-white/70" />
        </div>
        <AnimatePresence>
          {!isCollapsed && (
            <motion.span
              className="text-base font-semibold text-white/80 whitespace-nowrap overflow-hidden"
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

      <div className="flex-1 space-y-0.5 px-3 py-4">
        {navItems.map((item) => (
          <SidebarItem
            key={item.label}
            icon={item.icon}
            label={item.label}
            isActive={activePage === item.label}
            isCollapsed={isCollapsed}
            onClick={() => setActivePage(item.label)}
            layoutId="sidebar-active-indicator"
          />
        ))}
      </div>

      <div className="px-3 py-3">
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="flex w-full items-center justify-center rounded-xl border border-white/[0.05] bg-white/[0.02] p-2 text-white/25 transition-colors hover:bg-white/[0.05] hover:text-white/50"
        >
          {isCollapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
        </button>
      </div>

      <div className="border-t border-white/[0.05] px-3 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/[0.08] text-xs font-semibold text-white/70">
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
                <p className="text-sm font-medium text-white/70">Kushal</p>
                <p className="text-[11px] text-white/25">Student</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.nav>
  );
}
