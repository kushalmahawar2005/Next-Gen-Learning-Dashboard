'use client';

import { Course } from '@/types/database';
import HeroTile from './HeroTile';
import CourseTile from './CourseTile';
import ActivityTile from './ActivityTile';

interface BentoGridProps {
  courses: Course[];
}

export default function BentoGrid({ courses }: BentoGridProps) {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-auto">
      {/* Hero Tile - spans 2 columns on desktop */}
      <HeroTile delay={0} />

      {/* First course tile next to hero on desktop */}
      {courses.length > 0 && (
        <CourseTile course={courses[0]} delay={0.1} />
      )}

      {/* Remaining course tiles */}
      {courses.slice(1).map((course, index) => (
        <CourseTile
          key={course.id}
          course={course}
          delay={0.1 * (index + 2)}
        />
      ))}

      {/* Activity Tile - spans full width */}
      <ActivityTile delay={0.1 * (courses.length + 1)} />
    </section>
  );
}
