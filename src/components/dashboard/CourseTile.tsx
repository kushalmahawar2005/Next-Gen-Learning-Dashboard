'use client';

import { motion } from 'framer-motion';
import DynamicIcon from '../ui/DynamicIcon';
import ProgressBar from '../ui/ProgressBar';
import GlowCard from '../ui/GlowCard';
import { Course } from '@/types/database';

interface CourseTileProps {
  course: Course;
  delay?: number;
}

export default function CourseTile({ course, delay = 0 }: CourseTileProps) {
  const getProgressColor = (progress: number) => {
    if (progress >= 80) return 'text-emerald-400';
    if (progress >= 50) return 'text-violet-400';
    if (progress >= 30) return 'text-amber-400';
    return 'text-rose-400';
  };

  const getProgressLabel = (progress: number) => {
    if (progress >= 80) return 'Almost done!';
    if (progress >= 50) return 'Great progress';
    if (progress >= 30) return 'Keep going';
    return 'Just started';
  };

  return (
    <GlowCard delay={delay}>
      <div className="flex h-full flex-col justify-between">
        <div>
          <motion.div
            className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/20 to-cyan-500/20 border border-white/[0.08]"
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{
              delay: delay + 0.2,
              type: 'spring',
              stiffness: 300,
              damping: 20,
            }}
          >
            <DynamicIcon
              name={course.icon_name}
              className="h-6 w-6 text-violet-400"
            />
          </motion.div>
          <motion.h3
            className="text-lg font-semibold text-white"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: delay + 0.3 }}
          >
            {course.title}
          </motion.h3>
          <motion.p
            className={`mt-1 text-xs font-medium ${getProgressColor(course.progress)} opacity-70`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            transition={{ delay: delay + 0.35 }}
          >
            {getProgressLabel(course.progress)}
          </motion.p>
        </div>

        <div className="mt-5">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs text-white/40">Progress</span>
            <motion.span
              className={`text-sm font-bold ${getProgressColor(course.progress)}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: delay + 0.5 }}
            >
              {course.progress}%
            </motion.span>
          </div>
          <ProgressBar progress={course.progress} delay={delay} />
        </div>
      </div>

      {/* Subtle gradient mesh background */}
      <div className="pointer-events-none absolute inset-0 -z-0 overflow-hidden rounded-2xl">
        <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-violet-600/5 blur-2xl" />
        <div className="absolute -bottom-10 -left-10 h-24 w-24 rounded-full bg-cyan-600/5 blur-2xl" />
      </div>
    </GlowCard>
  );
}
