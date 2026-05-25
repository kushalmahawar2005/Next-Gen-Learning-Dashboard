'use client';

import { motion } from 'framer-motion';
import { Clock } from 'lucide-react';

const scheduleItems = [
  { time: '09:00 AM', title: 'Advanced React Patterns', duration: '1h 30m', day: 'Today' },
  { time: '11:30 AM', title: 'TypeScript Workshop', duration: '45m', day: 'Today' },
  { time: '02:00 PM', title: 'System Design Review', duration: '1h', day: 'Today' },
  { time: '10:00 AM', title: 'Data Structures Practice', duration: '2h', day: 'Tomorrow' },
  { time: '01:00 PM', title: 'Algorithm Challenges', duration: '1h 30m', day: 'Tomorrow' },
  { time: '03:30 PM', title: 'React Patterns Lab', duration: '1h', day: 'Tomorrow' },
];

export default function ScheduleView() {
  const today = scheduleItems.filter((s) => s.day === 'Today');
  const tomorrow = scheduleItems.filter((s) => s.day === 'Tomorrow');

  return (
    <section>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="text-2xl font-bold text-white/90">Schedule</h1>
        <p className="mt-1 text-sm text-white/35">Your upcoming learning sessions</p>
      </motion.div>

      {[{ label: 'Today', items: today }, { label: 'Tomorrow', items: tomorrow }].map((group, gi) => (
        <div key={group.label} className="mt-8">
          <h2 className="text-xs font-medium text-white/25 uppercase tracking-[0.15em] mb-3">{group.label}</h2>
          <div className="space-y-2">
            {group.items.map((item, index) => (
              <motion.div
                key={`${item.title}-${item.time}`}
                className="flex items-center gap-4 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4 transition-colors hover:bg-white/[0.04]"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: gi * 0.2 + index * 0.08, duration: 0.4 }}
              >
                <div className="text-right w-20 shrink-0">
                  <p className="text-sm font-medium text-white/60">{item.time}</p>
                </div>
                <div className="h-8 w-[1px] bg-white/[0.08]" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-white/80">{item.title}</p>
                </div>
                <div className="flex items-center gap-1.5 text-white/25">
                  <Clock className="h-3.5 w-3.5" />
                  <span className="text-xs">{item.duration}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
