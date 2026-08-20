import type { Metadata } from 'next';
import { ThemeProvider } from '@/components/theme-provider';
import { ToastProvider } from '@/components/ui/toast';
import { SidebarProvider } from './context/sidebar-context';
import { AppShell } from '@/components/app-shell';
import './globals.css';

export const metadata: Metadata = {
  title: 'Dashboard App',
  description: 'Sidebar and TopNav layout',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-background text-foreground antialiased overflow-x-hidden">
        <ThemeProvider defaultTheme="system" storageKey="theme-preference">
          <ToastProvider>
            {/* SidebarProvider wraps the AppShell which contains Sidebar and TopNav */}
            <SidebarProvider>
              <AppShell>{children}</AppShell>
            </SidebarProvider>
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}