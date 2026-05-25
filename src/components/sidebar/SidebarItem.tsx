'use client';

import { motion } from 'framer-motion';
import DynamicIcon from '../ui/DynamicIcon';

interface SidebarItemProps {
  icon: string;
  label: string;
  isActive: boolean;
  isCollapsed: boolean;
  onClick: () => void;
  layoutId: string;
}

export default function SidebarItem({
  icon,
  label,
  isActive,
  isCollapsed,
  onClick,
  layoutId,
}: SidebarItemProps) {
  return (
    <button
      onClick={onClick}
      className={`relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
        isActive ? 'text-white' : 'text-white/30 hover:text-white/55'
      }`}
    >
      {isActive && (
        <motion.div
          layoutId={layoutId}
          className="absolute inset-0 rounded-xl bg-white/[0.06] border border-white/[0.05]"
          transition={{
            type: 'spring',
            stiffness: 350,
            damping: 30,
          }}
        />
      )}
      <span className="relative z-10 flex items-center justify-center">
        <DynamicIcon name={icon} className="h-[18px] w-[18px]" />
      </span>
      {!isCollapsed && (
        <motion.span
          className="relative z-10 text-[13px] font-medium whitespace-nowrap"
          initial={{ opacity: 0, width: 0 }}
          animate={{ opacity: 1, width: 'auto' }}
          exit={{ opacity: 0, width: 0 }}
          transition={{ duration: 0.2 }}
        >
          {label}
        </motion.span>
      )}
    </button>
  );
}
