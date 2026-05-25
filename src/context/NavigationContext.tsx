'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

type Page = 'Dashboard' | 'Courses' | 'Analytics' | 'Schedule' | 'Settings';

interface NavigationContextType {
  activePage: Page;
  setActivePage: (page: Page) => void;
}

const NavigationContext = createContext<NavigationContextType>({
  activePage: 'Dashboard',
  setActivePage: () => {},
});

export function NavigationProvider({ children }: { children: ReactNode }) {
  const [activePage, setActivePage] = useState<Page>('Dashboard');

  return (
    <NavigationContext.Provider value={{ activePage, setActivePage }}>
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigation() {
  return useContext(NavigationContext);
}

export type { Page };
