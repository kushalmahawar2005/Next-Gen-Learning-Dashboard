'use client';

import { icons } from 'lucide-react';
import { LucideProps } from 'lucide-react';

interface DynamicIconProps extends LucideProps {
  name: string;
}

export default function DynamicIcon({ name, ...props }: DynamicIconProps) {
  const iconName = name
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('') as keyof typeof icons;

  const IconComponent = icons[iconName];

  if (!IconComponent) {
    // Fallback to a default icon
    const FallbackIcon = icons['BookOpen'];
    return <FallbackIcon {...props} />;
  }

  return <IconComponent {...props} />;
}
