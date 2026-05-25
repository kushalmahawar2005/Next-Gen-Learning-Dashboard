'use client';

import { motion } from 'framer-motion';
import { Course } from '@/types/database';
import DynamicIcon from '../ui/DynamicIcon';
import ProgressBar from '../ui/ProgressBar';

interface CoursesViewProps {
  courses: Course[];
}

export default function CoursesView({ courses }: CoursesViewProps) {
  return (
    <section>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="text-2xl font-bold text-white/90">My Courses</h1>
        <p className="mt-1 text-sm text-white/35">Track your learning progress across all enrolled courses</p>
      </motion.div>

      <div className="mt-8 space-y-3">
        {courses.map((course, index) => (
          <motion.article
            key={course.id}
            className="group flex items-center gap-5 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5 transition-colors hover:bg-white/[0.04] hover:border-white/[0.1]"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08, duration: 0.4 }}
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/[0.05] border border-white/[0.06]">
              <DynamicIcon name={course.icon_name} className="h-5 w-5 text-white/50" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-semibold text-white/85">{course.title}</h3>
              <div className="mt-2.5 flex items-center gap-3">
                <div className="flex-1">
                  <ProgressBar progress={course.progress} delay={index * 0.08} />
                </div>
                <span className="text-xs font-semibold text-white/50 tabular-nums w-10 text-right">{course.progress}%</span>
              </div>
            </div>
          </motion.article>
        ))}

        {courses.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <p className="text-sm text-white/30">No courses found. Set up your Supabase database to see courses.</p>
          </div>
        )}
      </div>
    </section>
  );
}
