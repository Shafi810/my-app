'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  BarChart3,
  ShoppingCart,
  Users,
  FileText,
  Settings,
  ChevronLeft,
  X,
} from 'lucide-react';
import { useSidebar } from '@/app/context/sidebar-context';

const NAV_ITEMS = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Analytics', href: '/analytics', icon: BarChart3 },
  { name: 'Orders', href: '/orders', icon: ShoppingCart },
  { name: 'Customers', href: '/customers', icon: Users },
  { name: 'Reports', href: '/reports', icon: FileText },
  { name: 'Settings', href: '/settings', icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const { isCollapsed, toggleCollapse, isMobileOpen, setIsMobileOpen } = useSidebar();

  useEffect(() => {
    setIsMobileOpen(false);
  }, [pathname, setIsMobileOpen]);

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
          onClick={() => setIsMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 left-0 z-50 h-screen bg-card border-r border-border transition-all duration-300 ease-in-out flex flex-col overflow-x-hidden ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0 ${isCollapsed ? 'lg:w-16' : 'lg:w-64'} w-64`}
      >
        {/* Header */}
        <div className="h-16 flex items-center justify-between border-b border-border px-3 w-full shrink-0 relative">
          {isCollapsed ? (
            <div className="w-full flex items-center justify-center">
              <button
                type="button"
                onClick={toggleCollapse}
                className="hidden lg:flex p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
                aria-label="Expand sidebar"
              >
                <ChevronLeft className="h-5 w-5 rotate-180" />
              </button>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-3 min-w-0">
                <div className="h-8 w-8 rounded-lg bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg shrink-0">
                  A
                </div>
                <span className="font-semibold text-foreground truncate">
                  Acme Inc.
                </span>
              </div>

              <button
                type="button"
                onClick={toggleCollapse}
                className="hidden lg:flex p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent transition-colors shrink-0"
                aria-label="Collapse sidebar"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            </>
          )}

          {/* Close button inside mobile drawer */}
          <button
            type="button"
            onClick={() => setIsMobileOpen(false)}
            className="lg:hidden p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 p-2 space-y-2 overflow-y-auto overflow-x-hidden">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200 group relative ${
                  isCollapsed ? 'justify-center px-0' : ''
                } ${
                  isActive
                    ? 'bg-accent/60 text-foreground font-semibold shadow-sm'
                    : 'text-muted-foreground hover:bg-accent/40 hover:text-foreground'
                }`}
                title={isCollapsed ? item.name : undefined}
              >
                {/* Icon Wrapper with Rotating Border & Glow when Active */}
                <div className="relative flex items-center justify-center shrink-0">
                  {isActive ? (
                    <>
                      {/* Rotating Glow Blur Effect */}
                      <div
                        className="absolute -inset-1 rounded-lg animate-rotate-border blur-md opacity-70 -z-10"
                        style={{
                          background:
                            'conic-gradient(from var(--border-angle), #3b82f6, #8b5cf6, #ec4899, #3b82f6)',
                        }}
                      />

                      {/* Rotating Border Frame (2px thickness) */}
                      <div
                        className="p-[2px] rounded-lg animate-rotate-border flex items-center justify-center"
                        style={{
                          background:
                            'conic-gradient(from var(--border-angle), #3b82f6, #8b5cf6, #ec4899, #3b82f6)',
                        }}
                      >
                        <div className="bg-card p-1.5 rounded-[6px] flex items-center justify-center text-foreground">
                          <Icon className="h-4 w-4 shrink-0" />
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="p-2 rounded-lg text-muted-foreground group-hover:text-foreground transition-colors">
                      <Icon className="h-5 w-5 shrink-0" />
                    </div>
                  )}
                </div>

                {/* Label text */}
                {!isCollapsed && <span className="truncate">{item.name}</span>}

                {/* Collapsed Tooltip */}
                {isCollapsed && (
                  <div className="absolute left-full ml-3 px-2.5 py-1 bg-popover text-popover-foreground text-xs rounded-md shadow-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50 border border-border">
                    {item.name}
                  </div>
                )}
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
}