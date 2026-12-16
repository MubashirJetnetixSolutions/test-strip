import React from 'react';
import { StripImageVariant } from '../types';

export function ProductPicture({
  variant,
  className = 'w-10 h-10',
}: {
  variant: StripImageVariant;
  className?: string;
}) {
  const paletteMap: Record<
    StripImageVariant,
    { bg: string; vial: string; cap: string; pad1: string; pad2: string }
  > = {
    glucose: { bg: '#FFF1EC', vial: '#FFFFFF', cap: '#E4633B', pad1: '#F59E0B', pad2: '#E4633B' },
    ketone: { bg: '#F3EEFF', vial: '#FFFFFF', cap: '#6D28D9', pad1: '#A78BFA', pad2: '#EC4899' },
    urinalysis: { bg: '#ECFDF5', vial: '#FFFFFF', cap: '#059669', pad1: '#34D399', pad2: '#FBBF24' },
    water: { bg: '#EFF6FF', vial: '#FFFFFF', cap: '#2563EB', pad1: '#38BDF8', pad2: '#3B82F6' },
    ph: { bg: '#FEF3C7', vial: '#FFFFFF', cap: '#D97706', pad1: '#F43F5E', pad2: '#10B981' },
    cholesterol: { bg: '#F4F4F5', vial: '#FFFFFF', cap: '#18191B', pad1: '#E4633B', pad2: '#52525B' },
  };
  const palette = paletteMap[variant];

  return (
    <div
      className={`${className} rounded-xl flex items-center justify-center shrink-0 border border-black/5`}
      style={{ backgroundColor: palette.bg }}
    >
      <svg viewBox="0 0 36 36" fill="none" className="w-7 h-7" aria-hidden="true">
        {/* Vial / Strip Box */}
        <rect x="8" y="10" width="12" height="19" rx="2.5" fill={palette.vial} stroke="#D4D4D8" strokeWidth="1" />
        <rect x="9" y="6.5" width="10" height="4" rx="1.2" fill={palette.cap} />
        {/* Single Test Strip beside vial */}
        <rect x="23" y="7" width="4.5" height="22" rx="1.2" fill="#FFFFFF" stroke="#D4D4D8" strokeWidth="0.9" />
        <rect x="23.8" y="9" width="2.9" height="2.6" rx="0.5" fill={palette.pad1} />
        <rect x="23.8" y="13" width="2.9" height="2.6" rx="0.5" fill={palette.pad2} />
        <rect x="23.8" y="17" width="2.9" height="2.6" rx="0.5" fill={palette.cap} />
      </svg>
    </div>
  );
}

export function AdminAvatar({ className = 'w-14 h-14' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} role="img" aria-label="Daniel Carter">
      <circle cx="32" cy="32" r="32" fill="#FCE7DF" />
      <path d="M16 30C16 18 23 13 32 13C41 13 48 18 48 30V45H16V30Z" fill="#27272A" />
      <path d="M12 64C14 52 22 47 32 47C42 47 50 52 52 64H12Z" fill="#37383A" />
      <rect x="27.5" y="40" width="9" height="8" rx="4" fill="#F2C6B0" />
      <ellipse cx="32" cy="31" rx="10.5" ry="12.5" fill="#F7D2BF" />
      <path d="M21 26C23 18 29 15 35 16C40 17 43 21 43 26C39 21 26 21 21 26Z" fill="#27272A" />
      <circle cx="27.5" cy="30.5" r="1.35" fill="#18191B" />
      <circle cx="36.5" cy="30.5" r="1.35" fill="#18191B" />
      <path d="M28.5 36.2C30.4 37.8 33.6 37.8 35.5 36.2" stroke="#B45B49" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
