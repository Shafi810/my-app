'use client';

import { useState, useRef, KeyboardEvent } from 'react';
import Link from 'next/link';
import { Search, Bell, Settings, LogOut, Check, Menu } from 'lucide-react';
import { useClickOutside } from '@/components/hooks/use-click-outside';
import { useSidebar } from '@/app/context/sidebar-context';

interface Notification {
  id: string;
  title: string;
  time: string;
  unread: boolean;
}

const INITIAL_NOTIFICATIONS: Notification[] = [
  { id: '1', title: 'New order #3284 received', time: '2 min ago', unread: true },
  { id: '2', title: 'Analytics report is ready for download', time: '1 hour ago', unread: true },
  { id: '3', title: 'Database backup completed', time: '5 hours ago', unread: false },
];

export function TopNav() {
  const { setIsMobileOpen } = useSidebar();
  const [notifications, setNotifications] = useState<Notification[]>(INITIAL_NOTIFICATIONS);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  useClickOutside(notifRef, () => setIsNotifOpen(false));
  useClickOutside(profileRef, () => setIsProfileOpen(false));

  const unreadCount = notifications.filter((n) => n.unread).length;

  const markAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, unread: false } : n))
    );
  };

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const handleKeyDown = (e: KeyboardEvent, closeFn: () => void) => {
    if (e.key === 'Escape') closeFn();
  };

  return (
    <header className="h-16 w-full border-b border-border bg-card px-3 sm:px-4 flex items-center justify-between gap-2 sm:gap-4 sticky top-0 z-30">
      <div className="flex items-center gap-2 flex-1 max-w-md">
        {/* Mobile Hamburger Menu Toggle */}
        <button
          type="button"
          onClick={() => setIsMobileOpen(true)}
          className="lg:hidden p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
          aria-label="Open sidebar"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Responsive Search Input */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search..."
            className="w-full h-9 pl-9 pr-3 sm:pr-4 rounded-lg bg-muted/50 border border-border text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
        {/* Notifications Dropdown */}
        <div className="relative" ref={notifRef}>
          <button
            type="button"
            onClick={() => {
              setIsNotifOpen(!isNotifOpen);
              setIsProfileOpen(false);
            }}
            onKeyDown={(e) => handleKeyDown(e, () => setIsNotifOpen(false))}
            className="relative p-2 rounded-lg hover:bg-accent text-muted-foreground hover:text-foreground transition-colors"
            aria-label="View notifications"
          >
            <Bell className="h-5 w-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 h-4 min-w-4 px-1 rounded-full bg-primary text-[10px] font-bold text-primary-foreground flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>

          {isNotifOpen && (
            <div
              className="absolute right-0 mt-2 w-[calc(100vw-24px)] sm:w-80 max-w-xs sm:max-w-none rounded-xl border border-border bg-popover text-popover-foreground shadow-lg z-50 overflow-hidden animate-in fade-in-50 zoom-in-95"
              onKeyDown={(e) => handleKeyDown(e, () => setIsNotifOpen(false))}
            >
              <div className="p-3 border-b border-border flex items-center justify-between">
                <span className="font-semibold text-sm">Notifications</span>
                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={markAllAsRead}
                    className="text-xs text-primary hover:underline flex items-center gap-1"
                  >
                    <Check className="h-3 w-3" /> Mark all read
                  </button>
                )}
              </div>

              <div className="max-h-80 overflow-y-auto divide-y divide-border/50">
                {notifications.length === 0 ? (
                  <div className="p-4 text-center text-xs text-muted-foreground">
                    No notifications
                  </div>
                ) : (
                  notifications.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => markAsRead(item.id)}
                      className={`p-3 flex items-start gap-3 text-sm cursor-pointer transition-colors ${
                        item.unread ? 'bg-accent/40 hover:bg-accent/70' : 'hover:bg-accent/20'
                      }`}
                    >
                      <div className="mt-1.5 shrink-0">
                        <span
                          className={`h-2 w-2 rounded-full block ${
                            item.unread ? 'bg-primary' : 'bg-transparent'
                          }`}
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={`text-xs ${item.unread ? 'font-medium text-foreground' : 'text-muted-foreground'}`}>
                          {item.title}
                        </p>
                        <span className="text-[10px] text-muted-foreground block mt-1">
                          {item.time}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* User Profile Dropdown */}
        <div className="relative" ref={profileRef}>
          <button
            type="button"
            onClick={() => {
              setIsProfileOpen(!isProfileOpen);
              setIsNotifOpen(false);
            }}
            onKeyDown={(e) => handleKeyDown(e, () => setIsProfileOpen(false))}
            className="flex items-center gap-2 p-1 rounded-full hover:bg-accent transition-colors focus:outline-none focus:ring-2 focus:ring-primary/20"
            aria-label="User menu"
          >
            <div className="h-8 w-8 rounded-full bg-primary/10 border border-primary/20 text-primary flex items-center justify-center font-medium text-sm">
              JD
            </div>
          </button>

          {isProfileOpen && (
            <div
              className="absolute right-0 mt-2 w-52 sm:w-56 rounded-xl border border-border bg-popover text-popover-foreground shadow-lg z-50 p-1.5 animate-in fade-in-50 zoom-in-95"
              onKeyDown={(e) => handleKeyDown(e, () => setIsProfileOpen(false))}
            >
              <div className="px-3 py-2 border-b border-border mb-1">
                <p className="text-sm font-medium text-foreground truncate">John Doe</p>
                <p className="text-xs text-muted-foreground truncate">john@example.com</p>
              </div>

              <div className="space-y-0.5" role="menu">
                <Link
                  href="/settings"
                  onClick={() => setIsProfileOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2 text-xs font-medium rounded-lg text-foreground hover:bg-accent transition-colors"
                  role="menuitem"
                >
                  <Settings className="h-4 w-4 text-muted-foreground" />
                  Settings
                </Link>

                <button
                  type="button"
                  onClick={() => setIsProfileOpen(false)}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-medium rounded-lg text-destructive hover:bg-destructive/10 transition-colors text-left"
                  role="menuitem"
                >
                  <LogOut className="h-4 w-4" />
                  Log Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}