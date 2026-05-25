'use client';

import { NavigationProvider, useNavigation } from '@/context/NavigationContext';
import { Course } from '@/types/database';
import Sidebar from '../sidebar/Sidebar';
import BentoGrid from './BentoGrid';
import CoursesView from '../views/CoursesView';
import AnalyticsView from '../views/AnalyticsView';
import ScheduleView from '../views/ScheduleView';
import SettingsView from '../views/SettingsView';
import { AnimatePresence, motion } from 'framer-motion';

interface DashboardShellProps {
  courses: Course[];
}

function MainContent({ courses }: { courses: Course[] }) {
  const { activePage } = useNavigation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={activePage}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.25, ease: [0.21, 0.47, 0.32, 0.98] }}
      >
        {activePage === 'Dashboard' && <BentoGrid courses={courses} />}
        {activePage === 'Courses' && <CoursesView courses={courses} />}
        {activePage === 'Analytics' && <AnalyticsView />}
        {activePage === 'Schedule' && <ScheduleView />}
        {activePage === 'Settings' && <SettingsView />}
      </motion.div>
    </AnimatePresence>
  );
}

export default function DashboardShell({ courses }: DashboardShellProps) {
  return (
    <NavigationProvider>
      <div className="flex min-h-screen">
        {/* Desktop / Tablet Sidebar */}
        <Sidebar />

        {/* Main Content Area */}
        <main className="relative z-10 flex-1 px-4 py-6 pb-24 md:px-8 md:py-8 md:pb-8">
          <MainContent courses={courses} />
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <Sidebar isMobile />
    </NavigationProvider>
  );
}
