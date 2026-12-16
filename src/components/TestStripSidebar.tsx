import React from 'react';
import {
  LayoutGrid,
  LogOut,
  Package,
  Settings,
  ShoppingBag,
  Truck,
  Users,
  Zap,
} from 'lucide-react';
import { NavPage } from '../types';

interface TestStripSidebarProps {
  activePage: NavPage;
  onSelectPage: (page: NavPage) => void;
  onLogout: () => void;
}

const NAV_ITEMS: {
  id: NavPage;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutGrid },
  { id: 'products', label: 'Products', icon: Package },
  { id: 'clients', label: 'Clients', icon: Users },
  { id: 'couriers', label: 'Couriers', icon: Truck },
  { id: 'purchases', label: 'Purchases', icon: ShoppingBag },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export function TestStripSidebar({
  activePage,
  onSelectPage,
  onLogout,
}: TestStripSidebarProps) {
  return (
    <aside
      aria-label="Test Strip navigation"
      className="w-full lg:w-[216px] shrink-0 ts-sidebar-card rounded-[28px] p-4 flex flex-col justify-between select-none"
    >
      <div>
        {/* Brand Header */}
        <button
          type="button"
          onClick={() => onSelectPage('dashboard')}
          aria-label="Go to Dashboard"
          className="cursor-pointer flex items-center justify-center px-2 pt-1 pb-4 mb-2 border-b border-white/10 w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E4633B] rounded-xl"
        >
          <img
            src="/assets/aistudio/logo-test-strip_b539f235.png"
            alt="Cash for Test Strips North Carolina"
            referrerPolicy="no-referrer"
            className="w-full max-w-[168px] h-auto max-h-20 object-contain"
          />
        </button>

        {/* Nav Items */}
        <nav className="flex lg:flex-col gap-1.5 mt-3 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const isActive = activePage === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onSelectPage(id)}
                aria-current={isActive ? 'page' : undefined}
                className={`cursor-pointer flex items-center gap-3 px-2 py-2 rounded-full text-[13px] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E4633B] ${
                  isActive
                    ? 'text-white font-medium'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                <span
                  className={`w-8 h-8 rounded-full flex items-center justify-center transition-all shrink-0 ${
                    isActive
                      ? 'bg-white text-[#E4633B] shadow-[0_4px_12px_rgba(0,0,0,0.22)]'
                      : 'bg-white/10 text-white/65'
                  }`}
                >
                  <Icon className="w-4 h-4 stroke-[2]" />
                </span>
                <span>{label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Section: Promo Card + Logout */}
      <div className="flex flex-col gap-3 mt-3 lg:mt-6">
        <div className="hidden lg:block cursor-pointer rounded-[22px] bg-[#3A3B3D]/85 border border-white/10 p-4 relative overflow-hidden">
          <h3 className="text-[13.5px] font-medium text-white leading-snug relative z-10">
            Test Strip Operations
          </h3>
          <p className="text-[10.5px] text-white/65 leading-relaxed mt-1.5 relative z-10">
            Manage batch SKUs, clients, couriers, and purchase orders seamlessly.
          </p>
          <button
            type="button"
            onClick={() => onSelectPage('products')}
            className="cursor-pointer relative z-10 mt-3.5 px-4 py-2 rounded-full bg-white hover:bg-white/90 text-[#18191B] text-[11px] font-semibold transition-colors shadow-sm"
          >
            Get Started
          </button>

          {/* Bottom-right ambient orange badge */}
          <div className="pointer-events-none absolute -right-2 -bottom-2 w-14 h-14 rounded-full bg-[#E4633B]/30 flex items-center justify-center">
            <Zap className="w-5 h-5 text-[#F0734B]/80 fill-[#F0734B]/40" />
          </div>
        </div>

        <button
          type="button"
          onClick={onLogout}
          className="cursor-pointer group flex items-center gap-3 px-2 py-2 rounded-full text-[13px] text-white/70 hover:text-white transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E4633B] border-t border-white/10 pt-3"
        >
          <span className="w-8 h-8 rounded-full flex items-center justify-center transition-all shrink-0 bg-white/10 text-white/75 group-hover:bg-[#E4633B] group-hover:text-white">
            <LogOut className="w-4 h-4 stroke-[2]" />
          </span>
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}
