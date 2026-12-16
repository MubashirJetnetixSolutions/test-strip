import React, { useState } from 'react';
import {
  Boxes,
  Calendar,
  CheckCircle2,
  DollarSign,
  Eye,
  FileText,
  Plus,
  Search,
  ShieldCheck,
  Trash2,
  Truck,
  Users,
  X,
} from 'lucide-react';
import {
  ClientItem,
  CourierItem,
  ProductItem,
  PurchaseItem,
  StripImageVariant,
} from '../types';
import { ProductPicture } from './TestStripVisuals';
import { DetailBackBar, DetailStatCard } from './DetailShared';

interface PurchasesPageProps {
  purchases: PurchaseItem[];
  products: ProductItem[];
  clients: ClientItem[];
  couriers: CourierItem[];
  onAddPurchase: (purchase: PurchaseItem) => void;
  onDeletePurchase: (id: string) => void;
}

export function PurchasesPage({
  purchases,
  products,
  clients,
  couriers,
  onAddPurchase,
  onDeletePurchase,
}: PurchasesPageProps) {
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [viewing, setViewing] = useState<PurchaseItem | null>(null);

  const [draft, setDraft] = useState({
    productName: products[0]?.name || 'GlucoCheck Pro 50ct Strips',
    picture: (products[0]?.picture || 'glucose') as StripImageVariant,
    client: clients[0]?.name || 'Apex Medical Clinic',
    courier: couriers[0]?.name || 'FedEx Priority Med',
    price: String(products[0]?.price || 29.5),
    qty: '20',
    purchaseDate: '12 Jul, 2024',
  });

  const filtered = purchases.filter((p) => {
    const q = search.trim().toLowerCase();
    return (
      !q ||
      p.id.toLowerCase().includes(q) ||
      p.productName.toLowerCase().includes(q) ||
      p.client.toLowerCase().includes(q) ||
      p.courier.toLowerCase().includes(q)
    );
  });

  const handleProductChange = (selectedName: string) => {
    const match = products.find((p) => p.name === selectedName);
    setDraft((prev) => ({
      ...prev,
      productName: selectedName,
      picture: match?.picture || prev.picture,
      price: match ? String(match.price) : prev.price,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.productName.trim()) return;
    onAddPurchase({
      id: `PO-${Math.floor(4100 + Math.random() * 899)}`,
      productName: draft.productName.trim(),
      picture: draft.picture,
      client: draft.client,
      courier: draft.courier,
      price: Number(draft.price) || 0,
      qty: Number(draft.qty) || 1,
      purchaseDate: draft.purchaseDate,
    });
    setModalOpen(false);
  };

  if (viewing) {
    const orderTotal = viewing.price * viewing.qty;
    const matchedClient = clients.find(
      (c) => c.name.toLowerCase() === viewing.client.toLowerCase()
    );
    const matchedCourier = couriers.find(
      (c) => c.name.toLowerCase() === viewing.courier.toLowerCase()
    );

    return (
      <div className="space-y-5">
        <DetailBackBar
          backLabel="Back to Purchases"
          onBack={() => setViewing(null)}
          actions={
            <button
              type="button"
              onClick={() => {
                onDeletePurchase(viewing.id);
                setViewing(null);
              }}
              className="cursor-pointer inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FFF1EC] hover:bg-[#FFE2D7] text-[#D9532A] text-xs font-semibold transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Delete Order</span>
            </button>
          }
        />

        {/* Hero Order Card */}
        <div className="ts-soft-card rounded-[26px] p-5 sm:p-6 border border-white/75 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <ProductPicture variant={viewing.picture} className="w-16 h-16 rounded-2xl shrink-0" />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-white text-[#141517] font-mono text-[11px] font-semibold shadow-xs">
                  {viewing.id}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#DCFCE7] text-[#15803D] text-[11px] font-semibold">
                  Settled &amp; Verified
                </span>
              </div>
              <h1 className="font-display text-[26px] sm:text-[32px] font-normal tracking-[-0.02em] text-[#141517] leading-tight mt-1.5">
                {viewing.productName}
              </h1>
              <p className="text-xs text-[#6B7280] mt-1 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                <span>Purchased on {viewing.purchaseDate}</span>
              </p>
            </div>
          </div>

          <div className="sm:text-right bg-white/80 rounded-[20px] px-5 py-3.5 shadow-xs">
            <p className="text-[11px] font-medium text-[#6B7280]">Grand Order Total</p>
            <p className="font-display text-[28px] font-medium text-[#E4633B] leading-tight tabular-nums">
              ${orderTotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
          </div>
        </div>

        {/* 4 KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <DetailStatCard
            label="Order Total"
            value={`$${orderTotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
            sublabel="Net invoice amount"
            icon={DollarSign}
            accent
          />
          <DetailStatCard
            label="Unit Price"
            value={`$${viewing.price.toFixed(2)}`}
            sublabel="Per box rate"
            icon={FileText}
          />
          <DetailStatCard
            label="Order Quantity"
            value={`${viewing.qty} boxes`}
            sublabel="Verified box count"
            icon={Boxes}
          />
          <DetailStatCard
            label="Purchase Date"
            value={viewing.purchaseDate}
            sublabel={`Ref: ${viewing.id}`}
            icon={Calendar}
          />
        </div>

        {/* Rich Detail Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.15fr_0.75fr] gap-4">
          {/* Invoice Breakdown */}
          <div className="ts-white-card rounded-[24px] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-[#141517]">Invoice Breakdown</h2>
              <span className="text-[11px] font-mono text-[#6B7280]">{viewing.id}</span>
            </div>

            <div className="space-y-2.5 text-xs bg-[#F5F5F6] rounded-2xl p-4">
              <div className="flex justify-between gap-3">
                <span className="text-[#6B7280]">Line Item</span>
                <strong className="text-[#141517] text-right">{viewing.productName}</strong>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-[#6B7280]">Unit Rate</span>
                <strong className="tabular-nums text-[#141517]">${viewing.price.toFixed(2)}</strong>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-[#6B7280]">Quantity</span>
                <strong className="tabular-nums text-[#141517]">{viewing.qty} boxes</strong>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-[#6B7280]">Handling Fee</span>
                <strong className="tabular-nums text-[#15803D]">$0.00</strong>
              </div>
              <div className="flex justify-between gap-3 border-t border-zinc-200 pt-2.5">
                <span className="font-semibold text-[#141517]">Total Settled</span>
                <strong className="tabular-nums text-[#E4633B] text-sm">
                  ${orderTotal.toFixed(2)}
                </strong>
              </div>
            </div>
          </div>

          {/* Fulfillment & Chain of Custody */}
          <div className="ts-white-card rounded-[24px] p-5 space-y-4">
            <h2 className="text-sm font-semibold text-[#141517]">Chain of Custody</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="rounded-2xl bg-[#F8F8F9] p-3.5 flex items-start gap-2.5">
                <span className="w-8 h-8 rounded-full bg-[#FFF1EC] text-[#E4633B] flex items-center justify-center shrink-0">
                  <Users className="w-3.5 h-3.5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] text-[#6B7280]">Client</p>
                  <p className="text-xs font-semibold text-[#141517] truncate">{viewing.client}</p>
                  {matchedClient && (
                    <p className="text-[10.5px] text-[#6B7280] truncate mt-0.5">
                      {matchedClient.city} · {matchedClient.number}
                    </p>
                  )}
                </div>
              </div>

              <div className="rounded-2xl bg-[#F8F8F9] p-3.5 flex items-start gap-2.5">
                <span className="w-8 h-8 rounded-full bg-white text-[#141517] flex items-center justify-center shrink-0 shadow-xs">
                  <Truck className="w-3.5 h-3.5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] text-[#6B7280]">Courier</p>
                  <p className="text-xs font-semibold text-[#141517] truncate">{viewing.courier}</p>
                  {matchedCourier && (
                    <p className="text-[10.5px] text-[#6B7280] truncate mt-0.5">
                      {matchedCourier.status} · {matchedCourier.city}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* 3-Step Order Timeline */}
            <div className="space-y-2 pt-1">
              {[
                { title: 'Purchase Order Logged', meta: viewing.purchaseDate },
                { title: `Dispatched via ${viewing.courier}`, meta: 'Chain of custody verified' },
                { title: 'Inspection & Payout Completed', meta: `$${orderTotal.toFixed(2)} settled` },
              ].map((step) => (
                <div key={step.title} className="flex items-center justify-between text-xs py-1.5 border-b border-zinc-100 last:border-0">
                  <span className="inline-flex items-center gap-2 font-medium text-[#141517]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#15803D]" />
                    {step.title}
                  </span>
                  <span className="text-[11px] text-[#6B7280]">{step.meta}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Dark Verification Card */}
          <div className="cursor-pointer rounded-[24px] p-5 text-white flex flex-col justify-between bg-gradient-to-b from-[#454648] to-[#262729] shadow-[0_12px_28px_rgba(0,0,0,0.12)]">
            <div className="flex items-center justify-between">
              <span className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center">
                <ShieldCheck className="w-4 h-4 text-[#F0734B]" />
              </span>
              <span className="text-[11px] text-white/70">Payout Status</span>
            </div>

            <div className="my-4">
              <p className="text-[11px] text-white/65">Order Verification</p>
              <p className="font-display text-[26px] font-medium leading-tight mt-1">
                100% Cleared
              </p>
              <div className="mt-3 h-2.5 rounded-full bg-white/15 overflow-hidden">
                <div className="h-full w-full rounded-full bg-gradient-to-r from-[#EE6E45] to-[#F0734B]" />
              </div>
            </div>

            <p className="text-[11px] text-white/75">
              All {viewing.qty} boxes passed strip seal audit
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-[32px] font-normal tracking-[-0.02em] text-[#141517] leading-none">
            Purchases
          </h1>
          <p className="text-xs text-[#6B7280] mt-2">
            Purchase orders, invoiced quantities, and courier fulfillment history
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Search className="w-4 h-4 text-[#8E9096] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search PO ID, product, client..."
              className="rounded-full bg-white pl-9 pr-4 py-2.5 text-xs text-[#141517] shadow-xs w-60 focus:outline-none focus:ring-2 focus:ring-[#E4633B]/30"
            />
          </div>

          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#EE6E45] to-[#DF582E] hover:opacity-95 text-white text-xs font-medium shadow-[0_8px_18px_rgba(228,99,59,0.28)] transition-all whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Purchases</span>
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="ts-white-card rounded-[24px] p-4 sm:p-5 overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[940px]">
          <thead>
            <tr className="text-[11.5px] font-semibold text-[#6B7280] bg-[#F4F4F5]">
              <th className="py-3 px-3.5 rounded-l-xl">ID</th>
              <th className="py-3 px-3.5">Product Name</th>
              <th className="py-3 px-3.5">Picture</th>
              <th className="py-3 px-3.5">Client</th>
              <th className="py-3 px-3.5">Courier</th>
              <th className="py-3 px-3.5">Price</th>
              <th className="py-3 px-3.5">Qty</th>
              <th className="py-3 px-3.5">Purchase Date</th>
              <th className="py-3 px-3.5 rounded-r-xl text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100 text-xs">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={9} className="py-10 text-center text-[#6B7280]">
                  No purchases match your search.
                </td>
              </tr>
            ) : (
              filtered.map((po) => (
                <tr
                  key={po.id}
                  onClick={() => setViewing(po)}
                  className="cursor-pointer hover:bg-[#FAFAFA] transition-colors"
                >
                  <td className="py-3.5 px-3.5 font-mono text-[11.5px] font-semibold text-[#141517] tabular-nums">
                    {po.id}
                  </td>
                  <td className="py-3.5 px-3.5 font-semibold text-[#141517]">{po.productName}</td>
                  <td className="py-3.5 px-3.5">
                    <ProductPicture variant={po.picture} className="w-9 h-9" />
                  </td>
                  <td className="py-3.5 px-3.5 text-[#4B4C50]">{po.client}</td>
                  <td className="py-3.5 px-3.5 text-[#4B4C50]">{po.courier}</td>
                  <td className="py-3.5 px-3.5 font-medium text-[#141517] tabular-nums">
                    ${po.price.toFixed(2)}
                  </td>
                  <td className="py-3.5 px-3.5 font-medium text-[#141517] tabular-nums">
                    {po.qty}
                  </td>
                  <td className="py-3.5 px-3.5 text-[#6B7280] tabular-nums whitespace-nowrap">
                    {po.purchaseDate}
                  </td>
                  <td className="py-3.5 px-3.5 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setViewing(po);
                        }}
                        aria-label={`View ${po.id}`}
                        className="cursor-pointer w-8 h-8 rounded-full bg-[#F4F4F5] hover:bg-[#E7E7E9] text-[#18191B] inline-flex items-center justify-center transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeletePurchase(po.id);
                        }}
                        aria-label={`Delete ${po.id}`}
                        className="cursor-pointer w-8 h-8 rounded-full bg-[#FFF1EC] hover:bg-[#FFE2D7] text-[#D9532A] inline-flex items-center justify-center transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Add Purchases Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
          <div role="dialog" aria-modal="true" className="w-full max-w-lg bg-white rounded-[26px] p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-xl font-medium text-[#141517]">Add Purchases</h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="w-8 h-8 rounded-full flex items-center justify-center text-[#6B7280] hover:bg-zinc-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-medium text-[#6B7280] mb-1">
                    Product Name
                  </label>
                  <select
                    value={draft.productName}
                    onChange={(e) => handleProductChange(e.target.value)}
                    className="w-full rounded-xl bg-[#F4F4F5] px-3.5 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-[#E4633B]/30"
                  >
                    {products.map((p) => (
                      <option key={p.id} value={p.name}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-[#6B7280] mb-1">
                    Client
                  </label>
                  <select
                    value={draft.client}
                    onChange={(e) => setDraft({ ...draft, client: e.target.value })}
                    className="w-full rounded-xl bg-[#F4F4F5] px-3.5 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-[#E4633B]/30"
                  >
                    {clients.map((c) => (
                      <option key={c.id} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-[#6B7280] mb-1">
                    Courier
                  </label>
                  <select
                    value={draft.courier}
                    onChange={(e) => setDraft({ ...draft, courier: e.target.value })}
                    className="w-full rounded-xl bg-[#F4F4F5] px-3.5 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-[#E4633B]/30"
                  >
                    {couriers.map((c) => (
                      <option key={c.id} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-[#6B7280] mb-1">
                    Unit Price ($)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    required
                    value={draft.price}
                    onChange={(e) => setDraft({ ...draft, price: e.target.value })}
                    className="w-full rounded-xl bg-[#F4F4F5] px-3.5 py-2.5 text-xs tabular-nums focus:outline-none focus:ring-2 focus:ring-[#E4633B]/30"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-[#6B7280] mb-1">
                    Quantity
                  </label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={draft.qty}
                    onChange={(e) => setDraft({ ...draft, qty: e.target.value })}
                    className="w-full rounded-xl bg-[#F4F4F5] px-3.5 py-2.5 text-xs tabular-nums focus:outline-none focus:ring-2 focus:ring-[#E4633B]/30"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-medium text-[#6B7280] mb-1">
                    Purchase Date
                  </label>
                  <input
                    type="text"
                    value={draft.purchaseDate}
                    onChange={(e) => setDraft({ ...draft, purchaseDate: e.target.value })}
                    className="w-full rounded-xl bg-[#F4F4F5] px-3.5 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-[#E4633B]/30"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-full text-xs font-medium text-[#6B7280] hover:bg-zinc-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#EE6E45] to-[#DF582E] text-white text-xs font-medium"
                >
                  Save Purchase
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
