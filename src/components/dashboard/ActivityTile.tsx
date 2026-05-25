'use client';

import { motion } from 'framer-motion';
import GlowCard from '../ui/GlowCard';

function generateActivityData() {
  const weeks = 12;
  const daysPerWeek = 7;
  const data: number[][] = [];

  for (let w = 0; w < weeks; w++) {
    const week: number[] = [];
    for (let d = 0; d < daysPerWeek; d++) {
      const rand = Math.random();
      if (rand < 0.2) week.push(0);
      else if (rand < 0.4) week.push(1);
      else if (rand < 0.6) week.push(2);
      else if (rand < 0.8) week.push(3);
      else week.push(4);
    }
    data.push(week);
  }
  return data;
}

const activityData = generateActivityData();

const levelColors: Record<number, string> = {
  0: 'bg-white/[0.03]',
  1: 'bg-white/[0.08]',
  2: 'bg-white/[0.15]',
  3: 'bg-white/[0.25]',
  4: 'bg-white/[0.40]',
};

const dayLabels = ['Mon', '', 'Wed', '', 'Fri', '', 'Sun'];

export default function ActivityTile({ delay = 0 }: { delay?: number }) {
  return (
    <GlowCard colSpan="col-span-1 md:col-span-2 lg:col-span-3" delay={delay}>
      <div>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3 className="text-base font-semibold text-white/90">Activity</h3>
            <p className="text-xs text-white/30 mt-0.5">Your learning activity over the last 12 weeks</p>
          </div>
          <div className="flex items-center gap-1.5 text-[10px] text-white/25">
            <span>Less</span>
            {[0, 1, 2, 3, 4].map((level) => (
              <div
                key={level}
                className={`h-3 w-3 rounded-sm ${levelColors[level]}`}
              />
            ))}
            <span>More</span>
          </div>
        </div>

        <div className="flex gap-1">
          <div className="flex flex-col gap-1 pr-2">
            {dayLabels.map((label, i) => (
              <div key={i} className="flex h-[14px] items-center">
                <span className="text-[10px] text-white/15">{label}</span>
              </div>
            ))}
          </div>

          <div className="flex gap-1 flex-1">
            {activityData.map((week, weekIndex) => (
              <div key={weekIndex} className="flex flex-col gap-1 flex-1">
                {week.map((level, dayIndex) => (
                  <motion.div
                    key={`${weekIndex}-${dayIndex}`}
                    className={`aspect-square w-full rounded-sm ${levelColors[level]} transition-colors hover:ring-1 hover:ring-white/10`}
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      delay: delay + 0.3 + (weekIndex * 7 + dayIndex) * 0.008,
                      duration: 0.2,
                    }}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </GlowCard>
  );
}
