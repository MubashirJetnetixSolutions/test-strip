import React, { useState } from 'react';
import { ArrowRight, Eye, EyeOff, Lock, Mail, ShieldCheck, Zap } from 'lucide-react';

interface LoginPageProps {
  defaultEmail?: string;
  onLogin: (email: string) => void;
}

export function LoginPage({ defaultEmail = '', onLogin }: LoginPageProps) {
  const [email, setEmail] = useState(defaultEmail);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setError('Please enter your email address.');
      return;
    }
    if (!password.trim()) {
      setError('Please enter your password.');
      return;
    }
    setError(null);
    onLogin(trimmedEmail);
  };

  return (
    <div className="min-h-screen ts-outer-canvas p-3 sm:p-6 flex items-center justify-center">
      <div className="ts-main-shell rounded-[30px] max-w-4xl w-full p-3 sm:p-4 grid grid-cols-1 md:grid-cols-[0.92fr_1.08fr] gap-4 items-stretch">
        {/* Left Dark Brand Panel matching Sidebar */}
        <div className="ts-sidebar-card rounded-[24px] p-6 sm:p-8 flex flex-col justify-between text-white relative overflow-hidden">
          <div>
            <div className="pb-5 border-b border-white/10">
              <img
                src="/assets/aistudio/logo-test-strip_b539f235.png"
                alt="Cash for Test Strips North Carolina"
                referrerPolicy="no-referrer"
                className="w-44 h-auto object-contain"
              />
            </div>

            <div className="mt-7 space-y-2.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-[11px] font-medium text-white/85">
                <ShieldCheck className="w-3.5 h-3.5 text-[#F0734B]" />
                Operations Portal
              </span>
              <h2 className="font-display text-[26px] sm:text-[30px] font-normal tracking-[-0.02em] leading-tight">
                Test Strip Operations
              </h2>
              <p className="text-xs text-white/65 leading-relaxed">
                Manage batch SKUs, clients, couriers, and purchase orders seamlessly from one unified workspace.
              </p>
            </div>
          </div>

          <div className="mt-8 rounded-[20px] bg-[#3A3B3D]/85 border border-white/10 p-4 relative overflow-hidden">
            <p className="text-xs font-medium text-white relative z-10">
              Real-time Inventory &amp; Dispatch
            </p>
            <p className="text-[11px] text-white/60 mt-1 relative z-10">
              Track courier pickups, client payouts, and monthly purchase targets.
            </p>
            <div className="pointer-events-none absolute -right-2 -bottom-2 w-14 h-14 rounded-full bg-[#E4633B]/30 flex items-center justify-center">
              <Zap className="w-5 h-5 text-[#F0734B]/80 fill-[#F0734B]/40" />
            </div>
          </div>
        </div>

        {/* Right Login Form Card */}
        <div className="ts-white-card !cursor-default rounded-[24px] p-6 sm:p-9 flex flex-col justify-center">
          <div>
            <h1 className="font-display text-[30px] sm:text-[34px] font-normal tracking-[-0.03em] leading-tight text-[#141517]">
              Welcome Back
            </h1>
            <p className="text-xs text-[#6B7280] mt-1.5">
              Sign in with your account credentials to continue.
            </p>
          </div>

          {error && (
            <div className="mt-5 px-4 py-3 rounded-2xl bg-[#FFF1EC] text-[#D9532A] text-xs font-semibold">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="login-email"
                className="block text-[11px] font-medium text-[#6B7280] mb-1.5"
              >
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#8E9096] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  placeholder="admin@cashforteststrips.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError(null);
                  }}
                  className="w-full rounded-xl bg-[#F4F4F5] pl-10 pr-3.5 py-2.5 text-xs text-[#141517] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#E4633B]/30"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="block text-[11px] font-medium text-[#6B7280] mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#8E9096] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError(null);
                  }}
                  className="w-full rounded-xl bg-[#F4F4F5] pl-10 pr-10 py-2.5 text-xs text-[#141517] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#E4633B]/30"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="cursor-pointer absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7280] hover:text-[#141517] transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <label className="inline-flex items-center gap-2 text-xs text-[#4B4C50] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-3.5 h-3.5 rounded accent-[#E4633B] cursor-pointer"
                />
                <span>Remember me</span>
              </label>
              <span className="text-[11px] text-[#6B7280]">
                North Carolina Ops
              </span>
            </div>

            <button
              type="submit"
              className="cursor-pointer w-full mt-2 py-3 px-5 rounded-full bg-gradient-to-r from-[#EE6E45] to-[#DF582E] hover:opacity-95 text-white text-xs font-semibold shadow-[0_8px_18px_rgba(228,99,59,0.28)] transition-all flex items-center justify-center gap-2"
            >
              <span>Sign In</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
