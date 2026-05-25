'use client';

import { motion } from 'framer-motion';

interface ProgressBarProps {
  progress: number;
  delay?: number;
}

export default function ProgressBar({ progress, delay = 0 }: ProgressBarProps) {
  return (
    <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
      <motion.div
        className="absolute inset-y-0 left-0 rounded-full"
        initial={{ width: '0%' }}
        animate={{ width: `${progress}%` }}
        transition={{
          duration: 1.2,
          delay: delay + 0.3,
          ease: [0.21, 0.47, 0.32, 0.98],
        }}
      >
        <div className="h-full w-full rounded-full bg-gradient-to-r from-white/60 to-white/90" />
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-white/40 to-white/70 blur-sm opacity-50" />
      </motion.div>
    </div>
  );
}
