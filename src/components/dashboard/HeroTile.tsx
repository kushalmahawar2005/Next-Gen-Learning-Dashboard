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
            className="text-sm font-medium text-white/40 uppercase tracking-widest"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: delay + 0.2 }}
          >
            Dashboard
          </motion.p>
          <motion.h1
            className="mt-2 text-3xl font-bold text-white md:text-4xl"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: delay + 0.3 }}
          >
            Welcome back,{' '}
            <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Kushal
            </span>
            {' '}👋
          </motion.h1>
          <motion.p
            className="mt-2 text-base text-white/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: delay + 0.4 }}
          >
            Keep pushing your limits. You&apos;re doing great!
          </motion.p>
        </div>

        <motion.div
          className="mt-6 flex items-center gap-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: delay + 0.5 }}
        >
          {/* Streak */}
          <div className="flex items-center gap-2 rounded-xl bg-orange-500/10 px-4 py-2.5 border border-orange-500/20">
            <Flame className="h-5 w-5 text-orange-400" />
            <div>
              <p className="text-lg font-bold text-orange-400">{streak}</p>
              <p className="text-[10px] font-medium text-orange-400/60 uppercase tracking-wider">Day Streak</p>
            </div>
          </div>

          {/* Today's time */}
          <div className="flex items-center gap-2 rounded-xl bg-violet-500/10 px-4 py-2.5 border border-violet-500/20">
            <Zap className="h-5 w-5 text-violet-400" />
            <div>
              <p className="text-lg font-bold text-violet-400">{todayMinutes}m</p>
              <p className="text-[10px] font-medium text-violet-400/60 uppercase tracking-wider">Today</p>
            </div>
          </div>

          {/* XP Points */}
          <div className="flex items-center gap-2 rounded-xl bg-cyan-500/10 px-4 py-2.5 border border-cyan-500/20">
            <Trophy className="h-5 w-5 text-cyan-400" />
            <div>
              <p className="text-lg font-bold text-cyan-400">2.4k</p>
              <p className="text-[10px] font-medium text-cyan-400/60 uppercase tracking-wider">XP Points</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Abstract gradient mesh background */}
      <div className="pointer-events-none absolute inset-0 -z-0 overflow-hidden rounded-2xl">
        <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-violet-600/10 blur-3xl" />
        <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-cyan-600/10 blur-3xl" />
      </div>
    </GlowCard>
  );
}
