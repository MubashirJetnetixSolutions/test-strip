import React, { useState } from 'react';
import { CheckCircle2, Eye, EyeOff, Lock, User } from 'lucide-react';
import { ProfileSettings, SettingsTab } from '../types';
import { AdminAvatar } from './TestStripVisuals';

interface SettingsViewProps {
  profile: ProfileSettings;
  onSaveProfile: (next: ProfileSettings) => void;
}

export function SettingsView({ profile, onSaveProfile }: SettingsViewProps) {
  const [activeTab, setActiveTab] = useState<SettingsTab>('profile');
  const [draft, setDraft] = useState<ProfileSettings>(profile);

  // Security password fields
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [showPasswords, setShowPasswords] = useState(false);

  const [savedNotice, setSavedNotice] = useState<string | null>(null);
  const [errorNotice, setErrorNotice] = useState<string | null>(null);

  const showSaved = (msg: string) => {
    setErrorNotice(null);
    setSavedNotice(msg);
    window.setTimeout(() => setSavedNotice(null), 3000);
  };

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile(draft);
    showSaved('Profile settings updated successfully.');
  };

  const handleSecuritySave = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedNotice(null);
    if (!oldPassword) {
      setErrorNotice('Please enter your old password.');
      return;
    }
    if (newPassword.length < 8) {
      setErrorNotice('New password must be at least 8 characters long.');
      return;
    }
    if (newPassword !== confirmNewPassword) {
      setErrorNotice('New password and Confirm New Password do not match.');
      return;
    }
    setOldPassword('');
    setNewPassword('');
    setConfirmNewPassword('');
    showSaved('Security password updated successfully.');
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-[32px] font-normal tracking-[-0.02em] text-[#141517] leading-none">
          Settings
        </h1>
        <p className="text-xs text-[#6B7280] mt-2">
          Manage your Test Strip account profile and password security
        </p>
      </div>

      {/* Two Tabs: Profile & Security */}
      <div
        role="tablist"
        aria-label="Settings tabs"
        className="inline-flex items-center gap-1.5 bg-[#E9E9EB] p-1.5 rounded-full"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'profile'}
          onClick={() => {
            setActiveTab('profile');
            setErrorNotice(null);
            setSavedNotice(null);
          }}
          className={`inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs font-medium transition-all ${
            activeTab === 'profile'
              ? 'bg-white text-[#141517] shadow-xs'
              : 'text-[#6B7280] hover:text-[#141517]'
          }`}
        >
          <User className="w-3.5 h-3.5" />
          <span>Profile</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'security'}
          onClick={() => {
            setActiveTab('security');
            setErrorNotice(null);
            setSavedNotice(null);
          }}
          className={`inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs font-medium transition-all ${
            activeTab === 'security'
              ? 'bg-white text-[#141517] shadow-xs'
              : 'text-[#6B7280] hover:text-[#141517]'
          }`}
        >
          <Lock className="w-3.5 h-3.5" />
          <span>Security</span>
        </button>
      </div>

      {/* Feedback Banner */}
      {savedNotice && (
        <div className="max-w-2xl flex items-center gap-2 px-4 py-3 rounded-2xl bg-[#DCFCE7] text-[#15803D] text-xs font-semibold">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{savedNotice}</span>
        </div>
      )}
      {errorNotice && (
        <div className="max-w-2xl px-4 py-3 rounded-2xl bg-[#FFF1EC] text-[#D9532A] text-xs font-semibold">
          {errorNotice}
        </div>
      )}

      {/* Tab Content */}
      <div className="ts-white-card rounded-[24px] p-6 max-w-2xl">
        {activeTab === 'profile' && (
          <form onSubmit={handleProfileSave} className="space-y-5">
            <div className="flex items-center gap-4 pb-5 border-b border-zinc-100">
              <AdminAvatar className="w-16 h-16 rounded-full shrink-0" />
              <div>
                <h2 className="text-base font-semibold text-[#141517]">{draft.fullName}</h2>
                <p className="text-xs text-[#6B7280] mt-0.5">
                  {draft.role} · {draft.company}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="ts-full-name" className="block text-[11px] font-medium text-[#6B7280] mb-1.5">
                  Full Name
                </label>
                <input
                  id="ts-full-name"
                  type="text"
                  required
                  value={draft.fullName}
                  onChange={(e) => setDraft({ ...draft, fullName: e.target.value })}
                  className="w-full rounded-xl bg-[#F4F4F5] px-3.5 py-2.5 text-xs text-[#141517] focus:outline-none focus:ring-2 focus:ring-[#E4633B]/30"
                />
              </div>

              <div>
                <label htmlFor="ts-email" className="block text-[11px] font-medium text-[#6B7280] mb-1.5">
                  Email Address
                </label>
                <input
                  id="ts-email"
                  type="email"
                  required
                  value={draft.email}
                  onChange={(e) => setDraft({ ...draft, email: e.target.value })}
                  className="w-full rounded-xl bg-[#F4F4F5] px-3.5 py-2.5 text-xs text-[#141517] focus:outline-none focus:ring-2 focus:ring-[#E4633B]/30"
                />
              </div>

              <div>
                <label htmlFor="ts-phone" className="block text-[11px] font-medium text-[#6B7280] mb-1.5">
                  Phone Number
                </label>
                <input
                  id="ts-phone"
                  type="text"
                  value={draft.phone}
                  onChange={(e) => setDraft({ ...draft, phone: e.target.value })}
                  className="w-full rounded-xl bg-[#F4F4F5] px-3.5 py-2.5 text-xs text-[#141517] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#E4633B]/30"
                />
              </div>

              <div>
                <label htmlFor="ts-role" className="block text-[11px] font-medium text-[#6B7280] mb-1.5">
                  Role
                </label>
                <input
                  id="ts-role"
                  type="text"
                  value={draft.role}
                  onChange={(e) => setDraft({ ...draft, role: e.target.value })}
                  className="w-full rounded-xl bg-[#F4F4F5] px-3.5 py-2.5 text-xs text-[#141517] focus:outline-none focus:ring-2 focus:ring-[#E4633B]/30"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="ts-company" className="block text-[11px] font-medium text-[#6B7280] mb-1.5">
                  Organization
                </label>
                <input
                  id="ts-company"
                  type="text"
                  value={draft.company}
                  onChange={(e) => setDraft({ ...draft, company: e.target.value })}
                  className="w-full rounded-xl bg-[#F4F4F5] px-3.5 py-2.5 text-xs text-[#141517] focus:outline-none focus:ring-2 focus:ring-[#E4633B]/30"
                />
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#EE6E45] to-[#DF582E] hover:opacity-95 text-white text-xs font-medium shadow-[0_8px_18px_rgba(228,99,59,0.28)] transition-all"
              >
                Save Profile
              </button>
            </div>
          </form>
        )}

        {activeTab === 'security' && (
          <form onSubmit={handleSecuritySave} className="space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-zinc-100">
              <div>
                <h2 className="text-base font-semibold text-[#141517]">Security & Password</h2>
                <p className="text-xs text-[#6B7280] mt-0.5">
                  Update your password using your old password for verification.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowPasswords((prev) => !prev)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4B4C50] hover:text-[#141517]"
              >
                {showPasswords ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                {showPasswords ? 'Hide' : 'Show'}
              </button>
            </div>

            <div>
              <label htmlFor="sec-old" className="block text-[11px] font-medium text-[#6B7280] mb-1.5">
                Old Password
              </label>
              <input
                id="sec-old"
                type={showPasswords ? 'text' : 'password'}
                required
                value={oldPassword}
                onChange={(e) => setOldPassword(e.target.value)}
                placeholder="Enter old password"
                className="w-full rounded-xl bg-[#F4F4F5] px-3.5 py-2.5 text-xs text-[#141517] focus:outline-none focus:ring-2 focus:ring-[#E4633B]/30"
              />
            </div>

            <div>
              <label htmlFor="sec-new" className="block text-[11px] font-medium text-[#6B7280] mb-1.5">
                New Password
              </label>
              <input
                id="sec-new"
                type={showPasswords ? 'text' : 'password'}
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Minimum 8 characters"
                className="w-full rounded-xl bg-[#F4F4F5] px-3.5 py-2.5 text-xs text-[#141517] focus:outline-none focus:ring-2 focus:ring-[#E4633B]/30"
              />
            </div>

            <div>
              <label htmlFor="sec-confirm" className="block text-[11px] font-medium text-[#6B7280] mb-1.5">
                Confirm New Password
              </label>
              <input
                id="sec-confirm"
                type={showPasswords ? 'text' : 'password'}
                required
                value={confirmNewPassword}
                onChange={(e) => setConfirmNewPassword(e.target.value)}
                placeholder="Re-enter new password"
                className="w-full rounded-xl bg-[#F4F4F5] px-3.5 py-2.5 text-xs text-[#141517] focus:outline-none focus:ring-2 focus:ring-[#E4633B]/30"
              />
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#EE6E45] to-[#DF582E] hover:opacity-95 text-white text-xs font-medium shadow-[0_8px_18px_rgba(228,99,59,0.28)] transition-all"
              >
                Update Password
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
