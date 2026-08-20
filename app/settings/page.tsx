'use client';

import { useState, ChangeEvent, FormEvent } from 'react';
import {
  User,
  Shield,
  Bell,
  Palette,
  Upload,
  Check,
  AlertCircle,
  Save,
} from 'lucide-react';
import { useTheme } from '@/components/theme-provider';
import { useToast } from '@/components/ui/toast';

type TabType = 'profile' | 'account' | 'notifications' | 'appearance';
type AccentColor = 'blue' | 'purple' | 'emerald' | 'rose' | 'amber';

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const { showToast } = useToast();

  const [activeTab, setActiveTab] = useState<TabType>('profile');
  const [isDirty, setIsDirty] = useState(false);

  // Profile Form State
  const [profile, setProfile] = useState({
    name: 'Alex Morgan',
    bio: 'Product Designer & Frontend Developer. Crafting clean web experiences.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  });

  // Account Form State
  const [account, setAccount] = useState({
    email: 'alex.morgan@example.com',
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  // Notifications State
  const [notifications, setNotifications] = useState({
    emailAlerts: true,
    pushAlerts: true,
    smsAlerts: false,
    marketingEmails: false,
  });

  // Appearance State
  const [accentColor, setAccentColor] = useState<AccentColor>('blue');

  // Handle Tab Switch with Unsaved Guard
  const handleTabChange = (newTab: TabType) => {
    if (isDirty) {
      const confirmLeave = window.confirm(
        'You have unsaved changes. Switching tabs will keep your current drafts active.'
      );
      if (!confirmLeave) return;
    }
    setActiveTab(newTab);
  };

  // Avatar Image Upload
  const handleAvatarChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setProfile((prev) => ({ ...prev, avatar: imageUrl }));
      setIsDirty(true);
    }
  };

  // Form Submission
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsDirty(false);
    showToast('Settings saved successfully!');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      {/* Header */}
      <div className="pb-4 border-b border-border">
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Account Settings
        </h1>
        <p className="text-xs sm:text-sm text-muted-foreground mt-1">
          Manage your profile preferences, security parameters, and notifications.
        </p>
      </div>

      {/* Main Container */}
      <div className="flex flex-col md:flex-row gap-6 items-start">
        {/* Vertical / Horizontal Tabs */}
        <nav className="flex md:flex-col gap-1 w-full md:w-56 shrink-0 bg-muted/40 p-1.5 rounded-xl border border-border overflow-x-auto scrollbar-none">
          {[
            { id: 'profile', label: 'Profile', icon: User },
            { id: 'account', label: 'Account', icon: Shield },
            { id: 'notifications', label: 'Notifications', icon: Bell },
            { id: 'appearance', label: 'Appearance', icon: Palette },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleTabChange(tab.id as TabType)}
                className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap text-left ${
                  isActive
                    ? 'bg-card text-foreground shadow-sm border border-border/50'
                    : 'text-muted-foreground hover:text-foreground hover:bg-card/50'
                }`}
              >
                <Icon className={`h-4 w-4 ${isActive ? 'text-primary' : ''}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Tab Content Box */}
        <div className="flex-1 w-full min-w-0 bg-card border border-border rounded-xl p-5 sm:p-6 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* 1. PROFILE TAB */}
            {activeTab === 'profile' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-base font-semibold text-foreground">Profile Details</h2>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Update your public photo and personal bio.
                  </p>
                </div>

                {/* Avatar Upload */}
                <div className="flex items-center gap-4">
                  <img
                    src={profile.avatar}
                    alt="Avatar preview"
                    className="h-16 w-16 rounded-full object-cover border-2 border-border shadow-sm"
                  />
                  <div>
                    <label
                      htmlFor="avatar-upload"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-card hover:bg-accent text-foreground text-xs font-medium cursor-pointer transition-colors"
                    >
                      <Upload className="h-3.5 w-3.5 text-muted-foreground" />
                      Upload Photo
                    </label>
                    <input
                      id="avatar-upload"
                      type="file"
                      accept="image/*"
                      onChange={handleAvatarChange}
                      className="hidden"
                    />
                    <p className="text-[11px] text-muted-foreground mt-1">
                      JPG, PNG or GIF. Max size 2MB.
                    </p>
                  </div>
                </div>

                {/* Name */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">Full Name</label>
                  <input
                    type="text"
                    value={profile.name}
                    onChange={(e) => {
                      setProfile({ ...profile, name: e.target.value });
                      setIsDirty(true);
                    }}
                    className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                    required
                  />
                </div>

                {/* Bio */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">Bio</label>
                  <textarea
                    rows={4}
                    value={profile.bio}
                    onChange={(e) => {
                      setProfile({ ...profile, bio: e.target.value });
                      setIsDirty(true);
                    }}
                    className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none"
                  />
                  <p className="text-[11px] text-muted-foreground">
                    Brief description for your public profile.
                  </p>
                </div>
              </div>
            )}

            {/* 2. ACCOUNT TAB */}
            {activeTab === 'account' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-base font-semibold text-foreground">Account Credentials</h2>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Update your primary email and password.
                  </p>
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">Email Address</label>
                  <input
                    type="email"
                    value={account.email}
                    onChange={(e) => {
                      setAccount({ ...account, email: e.target.value });
                      setIsDirty(true);
                    }}
                    className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                    required
                  />
                </div>

                <div className="pt-4 border-t border-border space-y-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Change Password
                  </h3>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-foreground">Current Password</label>
                    <input
                      type="password"
                      placeholder="••••••••"
                      value={account.currentPassword}
                      onChange={(e) => {
                        setAccount({ ...account, currentPassword: e.target.value });
                        setIsDirty(true);
                      }}
                      className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-foreground">New Password</label>
                      <input
                        type="password"
                        placeholder="••••••••"
                        value={account.newPassword}
                        onChange={(e) => {
                          setAccount({ ...account, newPassword: e.target.value });
                          setIsDirty(true);
                        }}
                        className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-foreground">
                        Confirm New Password
                      </label>
                      <input
                        type="password"
                        placeholder="••••••••"
                        value={account.confirmPassword}
                        onChange={(e) => {
                          setAccount({ ...account, confirmPassword: e.target.value });
                          setIsDirty(true);
                        }}
                        className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 3. NOTIFICATIONS TAB */}
            {activeTab === 'notifications' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-base font-semibold text-foreground">Notification Preferences</h2>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Choose how and when you want to receive alerts.
                  </p>
                </div>

                <div className="divide-y divide-border">
                  {[
                    { id: 'emailAlerts', title: 'Email Notifications', desc: 'Receive emails about system activity and reports.' },
                    { id: 'pushAlerts', title: 'Push Notifications', desc: 'Real-time browser notifications for urgent actions.' },
                    { id: 'smsAlerts', title: 'SMS Alerts', desc: 'Get text message notifications for security events.' },
                    { id: 'marketingEmails', title: 'Marketing Communications', desc: 'Receive feature updates, newsletters, and tips.' },
                  ].map((item) => {
                    const key = item.id as keyof typeof notifications;
                    const isChecked = notifications[key];
                    return (
                      <div key={item.id} className="py-3.5 flex items-center justify-between gap-4">
                        <div>
                          <p className="text-sm font-medium text-foreground">{item.title}</p>
                          <p className="text-xs text-muted-foreground">{item.desc}</p>
                        </div>

                        {/* Instant Toggle Switch */}
                        <button
                          type="button"
                          role="switch"
                          aria-checked={isChecked}
                          onClick={() => {
                            setNotifications((prev) => ({ ...prev, [key]: !prev[key] }));
                            setIsDirty(true);
                          }}
                          className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-primary/20 ${
                            isChecked ? 'bg-primary' : 'bg-muted'
                          }`}
                        >
                          <span
                            className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-background shadow-lg ring-0 transition duration-200 ease-in-out ${
                              isChecked ? 'translate-x-5' : 'translate-x-0'
                            }`}
                          />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 4. APPEARANCE TAB */}
            {activeTab === 'appearance' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-base font-semibold text-foreground">Theme & Interface</h2>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Customize the look and feeling of your dashboard.
                  </p>
                </div>

                {/* Theme Mode Picker */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-foreground">Theme Mode</label>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { value: 'light', label: 'Light' },
                      { value: 'dark', label: 'Dark' },
                      { value: 'system', label: 'System' },
                    ].map((mode) => (
                      <button
                        key={mode.value}
                        type="button"
                        onClick={() => {
                          setTheme(mode.value as any);
                          setIsDirty(true);
                        }}
                        className={`p-3 rounded-xl border text-xs font-medium flex flex-col items-center gap-2 transition-all ${
                          theme === mode.value
                            ? 'border-primary bg-primary/5 text-primary'
                            : 'border-border bg-background text-muted-foreground hover:text-foreground'
                        }`}
                      >
                        <span className="capitalize">{mode.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Accent Color Picker */}
                <div className="space-y-2 pt-4 border-t border-border">
                  <label className="text-xs font-semibold text-foreground">Accent Color</label>
                  <div className="flex items-center gap-3">
                    {[
                      { id: 'blue', bg: 'bg-blue-600' },
                      { id: 'purple', bg: 'bg-purple-600' },
                      { id: 'emerald', bg: 'bg-emerald-600' },
                      { id: 'rose', bg: 'bg-rose-600' },
                      { id: 'amber', bg: 'bg-amber-600' },
                    ].map((color) => (
                      <button
                        key={color.id}
                        type="button"
                        onClick={() => {
                          setAccentColor(color.id as AccentColor);
                          setIsDirty(true);
                        }}
                        className={`h-8 w-8 rounded-full ${color.bg} flex items-center justify-center transition-transform hover:scale-105 focus:outline-none ring-2 ring-offset-2 ring-offset-background ${
                          accentColor === color.id ? 'ring-foreground' : 'ring-transparent'
                        }`}
                      >
                        {accentColor === color.id && <Check className="h-4 w-4 text-white" />}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Bottom Actions Bar */}
            <div className="pt-4 border-t border-border flex items-center justify-between gap-4">
              {isDirty ? (
                <div className="flex items-center gap-1.5 text-xs text-amber-600 dark:text-amber-400">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  <span>Unsaved changes</span>
                </div>
              ) : (
                <span />
              )}

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:opacity-90 transition-opacity shadow-sm"
              >
                <Save className="h-3.5 w-3.5" />
                Save Changes
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}