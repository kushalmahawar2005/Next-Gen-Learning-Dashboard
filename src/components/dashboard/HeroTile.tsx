'use client';

import { motion } from 'framer-motion';
import { Flame, Zap, Trophy } from 'lucide-react';
import GlowCard from '../ui/GlowCard';

export default function HeroTile({ delay = 0 }: { delay?: number }) {
  const streak = 12;
  const todayMinutes = 45;

  return (
    <GlowCard colSpan="col-span-1 md:col-span-2" rowSpan="row-span-1" delay={delay}>
      <div className="flex h-full flex-col justify-between">
        <div>
          <motion.p
            className="text-xs font-medium text-white/30 uppercase tracking-[0.2em]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: delay + 0.2 }}
          >
            Dashboard
          </motion.p>
          <motion.h1
            className="mt-3 text-3xl font-bold text-white md:text-4xl"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: delay + 0.3 }}
          >
            Welcome back,{' '}
            <span className="text-white/90">
              Kushal
            </span>
          </motion.h1>
          <motion.p
            className="mt-2 text-sm text-white/35"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: delay + 0.4 }}
          >
            Keep pushing your limits. You&apos;re doing great!
          </motion.p>
        </div>

        <motion.div
          className="mt-6 flex items-center gap-4"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: delay + 0.5 }}
        >
          <div className="flex items-center gap-2.5 rounded-xl bg-white/[0.04] px-4 py-2.5 border border-white/[0.06]">
            <Flame className="h-4 w-4 text-white/50" />
            <div>
              <p className="text-base font-bold text-white/90">{streak}</p>
              <p className="text-[9px] font-medium text-white/30 uppercase tracking-wider">Day Streak</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 rounded-xl bg-white/[0.04] px-4 py-2.5 border border-white/[0.06]">
            <Zap className="h-4 w-4 text-white/50" />
            <div>
              <p className="text-base font-bold text-white/90">{todayMinutes}m</p>
              <p className="text-[9px] font-medium text-white/30 uppercase tracking-wider">Today</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 rounded-xl bg-white/[0.04] px-4 py-2.5 border border-white/[0.06]">
            <Trophy className="h-4 w-4 text-white/50" />
            <div>
              <p className="text-base font-bold text-white/90">2.4k</p>
              <p className="text-[9px] font-medium text-white/30 uppercase tracking-wider">XP Points</p>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="pointer-events-none absolute inset-0 -z-0 overflow-hidden rounded-2xl">
        <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-white/[0.02] blur-3xl" />
        <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-white/[0.015] blur-3xl" />
      </div>
    </GlowCard>
  );
}
