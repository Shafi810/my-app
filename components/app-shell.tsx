'use client';

import { useSidebar } from '@/app/context/sidebar-context';
import { Sidebar } from '@/components/sidebar';
import { TopNav } from '@/components/top-nav';

export function AppShell({ children }: { children: React.ReactNode }) {
  const { isCollapsed } = useSidebar();

  return (
    <div className="relative min-h-screen flex flex-col lg:flex-row">
      <Sidebar />

      {/* Content Area: No left padding on mobile (0px), dynamic left padding on desktop */}
      <div
        className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ease-in-out pl-0 ${
          isCollapsed ? 'lg:pl-16' : 'lg:pl-64'
        }`}
      >
        <TopNav />
        <main className="flex-1 p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
}