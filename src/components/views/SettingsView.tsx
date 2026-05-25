'use client';

import { motion } from 'framer-motion';
import { User, Bell, Shield, Moon, Monitor, Volume2 } from 'lucide-react';

const settingsGroups = [
  {
    title: 'Profile',
    items: [
      { icon: User, label: 'Account Details', description: 'Manage your name, email and profile picture' },
    ],
  },
  {
    title: 'Preferences',
    items: [
      { icon: Moon, label: 'Appearance', description: 'Dark mode is active' },
      { icon: Bell, label: 'Notifications', description: 'Email and push notification preferences' },
      { icon: Volume2, label: 'Sound Effects', description: 'Toggle interaction sounds' },
    ],
  },
  {
    title: 'Security',
    items: [
      { icon: Shield, label: 'Privacy', description: 'Control your data and privacy settings' },
      { icon: Monitor, label: 'Sessions', description: 'Manage active sessions and devices' },
    ],
  },
];

export default function SettingsView() {
  return (
    <section>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="text-2xl font-bold text-white/90">Settings</h1>
        <p className="mt-1 text-sm text-white/35">Manage your account and preferences</p>
      </motion.div>

      {settingsGroups.map((group, gi) => (
        <div key={group.title} className="mt-8">
          <h2 className="text-xs font-medium text-white/25 uppercase tracking-[0.15em] mb-3">{group.title}</h2>
          <div className="space-y-2">
            {group.items.map((item, index) => (
              <motion.button
                key={item.label}
                className="flex w-full items-center gap-4 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4 text-left transition-colors hover:bg-white/[0.04] hover:border-white/[0.1]"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: gi * 0.15 + index * 0.06, duration: 0.4 }}
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.04] border border-white/[0.06]">
                  <item.icon className="h-4 w-4 text-white/40" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white/80">{item.label}</p>
                  <p className="text-xs text-white/30 mt-0.5">{item.description}</p>
                </div>
                <svg className="h-4 w-4 text-white/15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </motion.button>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
