'use client';

import { motion } from 'framer-motion';
import { TrendingUp, Clock, BookOpen, Target } from 'lucide-react';
import ActivityTile from '../dashboard/ActivityTile';

const stats = [
  { label: 'Total Hours', value: '128', icon: Clock, change: '+12h this week' },
  { label: 'Courses Active', value: '4', icon: BookOpen, change: '1 completed' },
  { label: 'Avg. Daily', value: '45m', icon: TrendingUp, change: '+8% vs last week' },
  { label: 'Goals Met', value: '86%', icon: Target, change: '12/14 this month' },
];

export default function AnalyticsView() {
  return (
    <section>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="text-2xl font-bold text-white/90">Analytics</h1>
        <p className="mt-1 text-sm text-white/35">Your learning statistics and performance insights</p>
      </motion.div>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08, duration: 0.4 }}
          >
            <stat.icon className="h-5 w-5 text-white/30 mb-3" />
            <p className="text-2xl font-bold text-white/90">{stat.value}</p>
            <p className="text-xs text-white/40 mt-0.5">{stat.label}</p>
            <p className="text-[11px] text-white/25 mt-2">{stat.change}</p>
          </motion.div>
        ))}
      </div>

      <div className="mt-6">
        <ActivityTile delay={0.3} />
      </div>
    </section>
  );
}
