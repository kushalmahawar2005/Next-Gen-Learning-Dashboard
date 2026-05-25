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
  return (
    <GlowCard delay={delay}>
      <div className="flex h-full flex-col justify-between">
        <div>
          <motion.div
            className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white/[0.05] border border-white/[0.06]"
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
              className="h-5 w-5 text-white/60"
            />
          </motion.div>
          <motion.h3
            className="text-base font-semibold text-white/90"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: delay + 0.3 }}
          >
            {course.title}
          </motion.h3>
        </div>

        <div className="mt-5">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs text-white/30">Progress</span>
            <motion.span
              className="text-sm font-semibold text-white/70"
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

      <div className="pointer-events-none absolute inset-0 -z-0 overflow-hidden rounded-2xl">
        <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/[0.01] blur-2xl" />
      </div>
    </GlowCard>
  );
}
