import React from 'react';
import { ArrowLeft } from 'lucide-react';

interface DetailBackBarProps {
  backLabel: string;
  onBack: () => void;
  actions?: React.ReactNode;
}

export function DetailBackBar({ backLabel, onBack, actions }: DetailBackBarProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <button
        type="button"
        onClick={onBack}
        className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white hover:bg-[#F4F4F5] text-[#141517] text-xs font-medium shadow-xs transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>{backLabel}</span>
      </button>

      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  );
}

interface DetailStatCardProps {
  label: string;
  value: string | number;
  sublabel?: string;
  icon: React.ComponentType<{ className?: string }>;
  accent?: boolean;
}

export function DetailStatCard({
  label,
  value,
  sublabel,
  icon: Icon,
  accent = false,
}: DetailStatCardProps) {
  return (
    <div className="ts-white-card rounded-[22px] p-4 sm:p-5 flex items-start justify-between gap-3">
      <div className="min-w-0">
        <p className="text-[11px] font-medium text-[#6B7280] truncate">{label}</p>
        <p className="font-display text-[22px] sm:text-[24px] font-medium text-[#141517] leading-tight mt-1 tabular-nums truncate">
          {value}
        </p>
        {sublabel && (
          <p className="text-[11px] text-[#8E9096] mt-1 truncate">{sublabel}</p>
        )}
      </div>
      <span
        className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
          accent
            ? 'bg-gradient-to-br from-[#F0734B] to-[#D9532A] text-white shadow-[0_6px_14px_rgba(228,99,59,0.28)]'
            : 'bg-[#F4F4F5] text-[#1D1E20]'
        }`}
      >
        <Icon className="w-4 h-4" />
      </span>
    </div>
  );
}
