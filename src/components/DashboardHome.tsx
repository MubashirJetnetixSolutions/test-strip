import React, { useState } from 'react';
import {
  Bot,
  Eye,
  LayoutGrid,
  Mic,
  MoreVertical,
  Package,
  Send,
  Settings,
  ShoppingBag,
  Truck,
  Users,
  X,
  Zap,
} from 'lucide-react';
import {
  INITIAL_CHATBOT_MESSAGES,
  RECENT_PURCHASES_ROWS,
  TOP_PERFORMING_COURIERS,
  TOP_PERFORMING_PRODUCTS,
  TOTAL_PURCHASES_BY_PERIOD,
} from '../data/testStripData';
import { ChatBubbleMessage, NavPage, StripImageVariant, SummaryPeriod } from '../types';
import { AdminAvatar, ProductPicture } from './TestStripVisuals';

interface DashboardHomeProps {
  productsCount: number;
  clientsCount: number;
  purchasesCount: number;
  onNavigate: (page: NavPage) => void;
}

const PERIODS: SummaryPeriod[] = ['Daily', 'Weekly', 'Monthly'];

interface RecentRow {
  id: string;
  productName: string;
  picture: StripImageVariant;
  client: string;
  courier: string;
  price: number;
  qty: number;
  purchaseDate: string;
}

export function DashboardHome({
  productsCount,
  clientsCount,
  purchasesCount,
  onNavigate,
}: DashboardHomeProps) {
  const [summaryPeriod, setSummaryPeriod] = useState<SummaryPeriod>('Daily');
  const [selectedMonth, setSelectedMonth] = useState<string>('Oct');
  const [chatMessages, setChatMessages] = useState<ChatBubbleMessage[]>(
    INITIAL_CHATBOT_MESSAGES
  );
  const [chatInput, setChatInput] = useState('');
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [viewingPurchase, setViewingPurchase] = useState<RecentRow | null>(null);

  const chartData = TOTAL_PURCHASES_BY_PERIOD[summaryPeriod];
  const selectedBar =
    chartData.bars.find((b) => b.month === selectedMonth) ||
    chartData.bars[chartData.bars.length - 1];
  const goalPct = Math.min(100, Math.round((selectedBar.value / 80) * 100));

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = chatInput.trim();
    if (!trimmed) return;

    const lower = trimmed.toLowerCase();
    let reply = `Total Purchases peaked at ${chartData.headlineAmount} in Oct. Top courier is John Doe ($400) and top product is Test Strip (400 / $400).`;
    if (lower.includes('courier')) {
      reply = 'Top performing courier is John Doe at $400, with Eion Morgan handling recent orders.';
    } else if (lower.includes('product') || lower.includes('strip')) {
      reply = `Top performing product is Test Strip (400 qty / $400) across ${productsCount} SKUs.`;
    } else if (lower.includes('client') || lower.includes('purchase')) {
      reply = `There are ${clientsCount} active clients and ${purchasesCount} recorded purchase orders.`;
    }

    setChatMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'user', text: trimmed, time: 'Just now' },
      { id: `b-${Date.now() + 1}`, sender: 'bot', text: reply },
    ]);
    setChatInput('');
  };

  const quickNavPills: {
    label: string;
    page: NavPage;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { label: 'Products', page: 'products', icon: Package },
    { label: 'Clients', page: 'clients', icon: Users },
    { label: 'Couriers', page: 'couriers', icon: Truck },
    { label: 'Purchases', page: 'purchases', icon: ShoppingBag },
    { label: 'Settings', page: 'settings', icon: Settings },
  ];

  return (
    <div className="flex flex-col gap-6 min-h-full">
      {/* Top Split: Total Purchases Headline & Quick Nav | AI Chatbot */}
      <div className="grid grid-cols-1 xl:grid-cols-[1.16fr_0.84fr] gap-5 items-stretch">
        {/* Left Side */}
        <div className="flex flex-col justify-between">
          <div>
            <h1 className="font-display text-[38px] sm:text-[44px] font-normal tracking-[-0.03em] leading-[1.05] text-[#141517]">
              Dashboard
            </h1>

            {/* Highlight Metric Card (current UI soft-clay card) */}
            <div className="mt-5 ts-soft-card rounded-[24px] p-5 border border-white/75">
              <div className="flex items-start justify-between gap-4">
                <p className="text-[15.5px] font-medium text-[#1D1E20] leading-snug max-w-[220px]">
                  {selectedBar.month} reached ${selectedBar.value}k in total purchases
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('purchases')}
                  aria-label="Open Purchases"
                  className="w-11 h-11 rounded-full bg-gradient-to-br from-[#F0734B] to-[#D9532A] text-white flex items-center justify-center shadow-[0_8px_18px_rgba(228,99,59,0.35)] hover:scale-105 transition-transform shrink-0"
                >
                  <Zap className="w-5 h-5 fill-white" />
                </button>
              </div>

              <div className="mt-4 h-9 rounded-full bg-[#DEDEE0] p-1 flex items-center justify-between">
                <div
                  className="h-full rounded-full bg-white shadow-[0_3px_10px_rgba(0,0,0,0.06)] transition-all duration-300"
                  style={{ width: `${goalPct}%` }}
                />
                <span className="text-[11.5px] pr-3 tabular-nums">
                  <strong className="font-semibold text-[#1D1E20]">
                    ${selectedBar.value},000
                  </strong>
                  <span className="text-[#7C7D82]"> / $80k</span>
                </span>
              </div>
            </div>
          </div>

          {/* 5 Circular Quick-Action Pills */}
          <div className="grid grid-cols-5 gap-2.5 sm:gap-3 mt-5">
            {quickNavPills.map(({ label, page, icon: Icon }) => (
              <button
                key={label}
                type="button"
                onClick={() => onNavigate(page)}
                className="cursor-pointer rounded-[28px] bg-[#EFEFF0] border border-white/80 py-3.5 px-1.5 flex flex-col items-center gap-2.5 shadow-[0_8px_20px_rgba(0,0,0,0.03)] hover:-translate-y-0.5 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E4633B]"
              >
                <span className="w-10 h-10 rounded-full bg-white shadow-[0_4px_10px_rgba(0,0,0,0.05)] flex items-center justify-center text-[#1D1E20]">
                  <Icon className="w-[17px] h-[17px] stroke-[1.9]" />
                </span>
                <span className="text-[11px] font-medium text-[#4B4C50]">{label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Right Side: AI Chatbot Panel */}
        <section
          aria-label="AI Chatbot"
          className="ts-chatbot-panel rounded-[28px] p-4 sm:p-5 flex flex-col justify-between min-h-[340px]"
        >
          <div className="flex flex-col">
            <div className="flex justify-center mb-4">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#EE6E45] to-[#DF582E] text-white text-xs font-medium shadow-[0_8px_20px_rgba(228,99,59,0.34)]">
                <Bot className="w-3.5 h-3.5" />
                <span>AI Chatbot</span>
              </span>
            </div>

            <div className="space-y-3 max-h-[225px] overflow-y-auto pr-1">
              {chatMessages.map((msg) => (
                <div key={msg.id}>
                  {msg.sender === 'user' ? (
                    <div className="flex flex-col items-end">
                      <div className="bg-[#DDDDE0] text-[#1D1E20] rounded-[18px] rounded-br-sm px-4 py-2.5 text-[12px] leading-snug max-w-[85%]">
                        {msg.text}
                      </div>
                      {msg.time && (
                        <span className="text-[10px] text-[#7C7D82] mt-1 pr-1">
                          {msg.time}
                        </span>
                      )}
                    </div>
                  ) : (
                    <div className="flex flex-col items-start">
                      <div className="bg-white text-[#1D1E20] rounded-[18px] rounded-bl-sm px-4 py-3 text-[12px] font-medium leading-snug shadow-[0_6px_16px_rgba(0,0,0,0.04)] max-w-[88%]">
                        {msg.text}
                      </div>

                      {msg.activities && (
                        <div className="grid grid-cols-2 gap-2.5 mt-2.5 w-full max-w-[95%]">
                          {msg.activities.map((act) => (
                            <div
                              key={act.label}
                              className="cursor-pointer bg-white rounded-[18px] px-3 py-2.5 shadow-[0_6px_16px_rgba(0,0,0,0.04)] flex items-center justify-between gap-2"
                            >
                              <div className="min-w-0">
                                <p className="text-[10.5px] text-[#6B7280] truncate">{act.label}</p>
                                <p className="text-[12px] font-semibold text-[#141517] mt-0.5 tabular-nums truncate">
                                  {act.value}
                                </p>
                              </div>
                              <svg viewBox="0 0 36 36" className="w-8 h-8 shrink-0 -rotate-90" aria-hidden="true">
                                <circle
                                  cx="18"
                                  cy="18"
                                  r="13"
                                  fill="none"
                                  stroke="#EFEFF1"
                                  strokeWidth="3.5"
                                />
                                <circle
                                  cx="18"
                                  cy="18"
                                  r="13"
                                  fill="none"
                                  stroke="#E4633B"
                                  strokeWidth="3.5"
                                  strokeLinecap="round"
                                  strokeDasharray="81.68"
                                  strokeDashoffset={81.68 * (1 - act.progress / 100)}
                                />
                              </svg>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <form
            onSubmit={handleSendChat}
            className="mt-4 bg-white rounded-full pl-4 pr-2.5 py-2 shadow-[0_8px_22px_rgba(0,0,0,0.05)] flex items-center gap-2"
          >
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Type something.."
              aria-label="Ask AI Chatbot"
              className="flex-1 text-xs text-[#141517] placeholder:text-[#8E9096] bg-transparent focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="w-7 h-7 rounded-full flex items-center justify-center text-[#4B4C50] hover:text-[#E4633B] transition-colors"
            >
              {chatInput.trim() ? <Send className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </button>
          </form>
        </section>
      </div>

      {/* Middle Section: Total Purchases Chart + Top Performing Couriers & Products */}
      <section aria-label="Purchases and Top Performers">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-[18px] font-medium text-[#1D1E20]">Summary</h2>

          <div
            role="tablist"
            aria-label="Purchases timeframe"
            className="inline-flex items-center gap-1 bg-[#E9E9EB] p-1 rounded-full"
          >
            {PERIODS.map((tab) => {
              const isActive = summaryPeriod === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSummaryPeriod(tab)}
                  className={`px-3.5 py-1.5 rounded-full text-[11.5px] font-medium transition-all ${
                    isActive
                      ? 'bg-white text-[#141517] shadow-xs'
                      : 'text-[#6B7280] hover:text-[#141517]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_1.35fr_0.75fr] gap-4 mt-3.5">
          {/* Card 1: Top Performing Couriers & Top Performing Products */}
          <div className="ts-soft-card rounded-[24px] p-3 flex flex-col gap-2.5">
            {/* Top Performing Couriers */}
            <div className="cursor-pointer bg-white rounded-[18px] p-3.5 shadow-[0_6px_18px_rgba(0,0,0,0.03)]">
              <div className="flex items-center justify-between text-[11px] font-semibold text-[#141517] mb-2">
                <span>Top Performing Couriers</span>
                <span className="text-[#6B7280] font-medium">Amount</span>
              </div>
              <div className="space-y-2">
                {TOP_PERFORMING_COURIERS.map((c) => (
                  <div key={c.id} className="flex items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2 min-w-0">
                      <AdminAvatar className="w-6 h-6 rounded-full shrink-0" />
                      <span className="font-medium text-[#141517] truncate">{c.name}</span>
                    </div>
                    <span className="font-semibold text-[#141517] tabular-nums">{c.amount}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Top Performing Products */}
            <div className="cursor-pointer bg-white rounded-[18px] p-3.5 shadow-[0_6px_18px_rgba(0,0,0,0.03)]">
              <div className="flex items-center justify-between text-[11px] font-semibold text-[#141517] mb-2">
                <span>Top Performing Products</span>
                <span className="text-[#6B7280] font-medium">Qty / Amount</span>
              </div>
              <div className="space-y-2">
                {TOP_PERFORMING_PRODUCTS.map((p) => (
                  <div key={p.id} className="flex items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2 min-w-0">
                      <ProductPicture variant={p.picture} className="w-6 h-6 rounded-lg" />
                      <span className="font-medium text-[#141517] truncate">{p.name}</span>
                    </div>
                    <span className="font-semibold text-[#141517] tabular-nums">
                      {p.quantity} / {p.amount}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Card 2: Total Purchases Feb–Oct Bar Chart ($ thousands) */}
          <div className="ts-white-card rounded-[24px] p-5 flex flex-col justify-between gap-4">
            <div className="flex items-baseline justify-between gap-2">
              <div>
                <p className="text-[11.5px] text-[#6B7280]">Total Purchases ($ thousands)</p>
                <p className="font-display text-[26px] font-medium text-[#141517] leading-none mt-1 tabular-nums">
                  ${selectedBar.value}k
                </p>
              </div>
              <span className="text-[11px] font-medium text-[#E4633B] tabular-nums">
                {selectedBar.month}
              </span>
            </div>

            <div className="grid grid-cols-9 gap-1.5 sm:gap-2 items-end pt-1">
              {chartData.bars.map((bar) => {
                const isSelected = bar.month === selectedBar.month;
                const heightPct = Math.round((bar.value / 80) * 100);
                return (
                  <button
                    key={bar.month}
                    type="button"
                    onClick={() => setSelectedMonth(bar.month)}
                    className="flex flex-col items-center gap-1.5 group focus-visible:outline-none"
                  >
                    <div className="w-2.5 sm:w-3 h-[86px] rounded-full bg-[#ECECED] flex items-end overflow-hidden">
                      <div
                        className={`w-full rounded-full transition-all duration-300 ${
                          isSelected
                            ? 'bg-[#E4633B]'
                            : 'bg-[#18191B] group-hover:bg-[#E4633B]/80'
                        }`}
                        style={{ height: `${heightPct}%` }}
                      />
                    </div>
                    <span
                      className={`text-[10px] tabular-nums ${
                        isSelected ? 'font-semibold text-[#141517]' : 'text-[#6B7280]'
                      }`}
                    >
                      {bar.month}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Card 3: Dark Peak Card */}
          <div className="cursor-pointer rounded-[24px] p-5 text-white flex flex-col justify-between bg-gradient-to-b from-[#454648] to-[#262729] shadow-[0_12px_28px_rgba(0,0,0,0.12)]">
            <svg viewBox="0 0 120 56" fill="none" className="w-full h-12" aria-hidden="true">
              <path
                d="M10 42 L26 32 L44 30 L60 31 L76 22 L92 25 L108 12"
                stroke="#E4633B"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="108" cy="12" r="4" fill="#E7D8CD" />
            </svg>

            <div className="mt-2">
              <p className="text-[11px] text-white/65">Peak Month</p>
              <p className="font-display text-[24px] font-medium leading-none mt-1 tabular-nums">
                {chartData.headlineAmount}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Full-Width Table: Recent Purchases from Image */}
      <section aria-label="Recent Purchases" className="ts-white-card rounded-[24px] p-5">
        <div className="flex items-center justify-between gap-3 mb-4">
          <h2 className="text-[17px] font-medium text-[#141517]">Recent Purchases</h2>

          <button
            type="button"
            onClick={() => onNavigate('purchases')}
            className="px-4 py-2 rounded-full bg-gradient-to-r from-[#EE6E45] to-[#DF582E] hover:opacity-95 text-white text-xs font-medium shadow-[0_6px_14px_rgba(228,99,59,0.24)] transition-all"
          >
            See All
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[820px]">
            <thead>
              <tr className="text-[11px] font-semibold text-[#6B7280] bg-[#F4F4F5] uppercase tracking-wide">
                <th className="py-3 px-3.5 rounded-l-xl">ID</th>
                <th className="py-3 px-3.5">Product Name</th>
                <th className="py-3 px-3.5">Picture</th>
                <th className="py-3 px-3.5">Client</th>
                <th className="py-3 px-3.5">Courier</th>
                <th className="py-3 px-3.5">Price</th>
                <th className="py-3 px-3.5">Qty</th>
                <th className="py-3 px-3.5">Purchase Date</th>
                <th className="py-3 px-3.5 rounded-r-xl text-right">
                  <LayoutGrid className="w-3.5 h-3.5 inline-block" aria-hidden="true" />
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 text-xs">
              {RECENT_PURCHASES_ROWS.map((row) => (
                <tr key={row.id} className="hover:bg-[#FAFAFA] transition-colors">
                  <td className="py-3.5 px-3.5 text-[#4B4C50] tabular-nums">{row.id}</td>
                  <td className="py-3.5 px-3.5 font-semibold text-[#141517]">{row.productName}</td>
                  <td className="py-3.5 px-3.5">
                    <ProductPicture variant={row.picture} className="w-9 h-9" />
                  </td>
                  <td className="py-3.5 px-3.5 text-[#4B4C50]">{row.client}</td>
                  <td className="py-3.5 px-3.5 text-[#4B4C50]">{row.courier}</td>
                  <td className="py-3.5 px-3.5 text-[#141517] tabular-nums">{row.price}</td>
                  <td className="py-3.5 px-3.5 text-[#141517] tabular-nums">{row.qty}</td>
                  <td className="py-3.5 px-3.5 text-[#6B7280] tabular-nums whitespace-nowrap">
                    {row.purchaseDate}
                  </td>
                  <td className="py-3.5 px-3.5 text-right relative">
                    <button
                      type="button"
                      onClick={() => setOpenMenuId(openMenuId === row.id ? null : row.id)}
                      aria-label={`Actions for purchase ${row.id}`}
                      className="w-8 h-8 rounded-full inline-flex items-center justify-center text-[#4B4C50] hover:bg-[#F4F4F5]"
                    >
                      <MoreVertical className="w-4 h-4" />
                    </button>

                    {openMenuId === row.id && (
                      <div className="absolute right-4 top-11 w-32 bg-white rounded-2xl shadow-xl border border-zinc-100 p-1.5 z-30 text-left">
                        <button
                          type="button"
                          onClick={() => {
                            setOpenMenuId(null);
                            setViewingPurchase(row);
                          }}
                          className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-[#141517] hover:bg-[#F4F4F5]"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          View
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-[11px] text-[#6B7280] mt-3 tabular-nums">
          Showing 1 to {RECENT_PURCHASES_ROWS.length} of {RECENT_PURCHASES_ROWS.length} entries
        </p>
      </section>

      {/* Purchase Detail Modal */}
      {viewingPurchase && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
          <div role="dialog" aria-modal="true" className="w-full max-w-sm bg-white rounded-[26px] p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <ProductPicture variant={viewingPurchase.picture} className="w-11 h-11" />
                <div>
                  <h3 className="text-sm font-semibold text-[#141517]">
                    Purchase #{viewingPurchase.id}
                  </h3>
                  <p className="text-[11px] text-[#6B7280]">{viewingPurchase.productName}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setViewingPurchase(null)}
                className="w-8 h-8 rounded-full flex items-center justify-center text-[#6B7280] hover:bg-zinc-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2 text-xs bg-[#F5F5F6] rounded-2xl p-4">
              <p className="flex justify-between">
                <span className="text-[#6B7280]">Client</span>
                <strong>{viewingPurchase.client}</strong>
              </p>
              <p className="flex justify-between">
                <span className="text-[#6B7280]">Courier</span>
                <strong>{viewingPurchase.courier}</strong>
              </p>
              <p className="flex justify-between">
                <span className="text-[#6B7280]">Price</span>
                <strong className="tabular-nums">${viewingPurchase.price}</strong>
              </p>
              <p className="flex justify-between">
                <span className="text-[#6B7280]">Qty</span>
                <strong className="tabular-nums">{viewingPurchase.qty}</strong>
              </p>
              <p className="flex justify-between">
                <span className="text-[#6B7280]">Purchase Date</span>
                <strong className="tabular-nums">{viewingPurchase.purchaseDate}</strong>
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
