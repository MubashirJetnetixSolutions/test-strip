import React, { useState } from 'react';
import {
  Boxes,
  Calendar,
  CheckCircle2,
  DollarSign,
  Eye,
  Package,
  Plus,
  Search,
  ShieldCheck,
  ShoppingBag,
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

interface ProductsPageProps {
  products: ProductItem[];
  clients: ClientItem[];
  couriers: CourierItem[];
  purchases: PurchaseItem[];
  onAddProduct: (product: ProductItem) => void;
  onDeleteProduct: (id: string) => void;
}

const PICTURE_OPTIONS: { value: StripImageVariant; label: string }[] = [
  { value: 'glucose', label: 'Glucose Strips' },
  { value: 'ketone', label: 'Ketone Strips' },
  { value: 'urinalysis', label: 'Urinalysis 10P' },
  { value: 'water', label: 'Water Quality' },
  { value: 'ph', label: 'pH Lab Pack' },
  { value: 'cholesterol', label: 'Cholesterol Strips' },
];

export function ProductsPage({
  products,
  clients,
  couriers,
  purchases,
  onAddProduct,
  onDeleteProduct,
}: ProductsPageProps) {
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [viewing, setViewing] = useState<ProductItem | null>(null);

  const [draft, setDraft] = useState({
    name: '',
    sku: '',
    price: '24.90',
    picture: 'glucose' as StripImageVariant,
    client: clients[0]?.name || 'Apex Medical Clinic',
    courier: couriers[0]?.name || 'FedEx Priority Med',
    qty: '100',
    date: '12 Jul, 2024',
  });

  const filtered = products.filter((p) => {
    const q = search.trim().toLowerCase();
    return (
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q) ||
      p.client.toLowerCase().includes(q) ||
      p.courier.toLowerCase().includes(q)
    );
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.name.trim() || !draft.sku.trim()) return;
    onAddProduct({
      id: `PRD-${Date.now()}`,
      name: draft.name.trim(),
      sku: draft.sku.trim().toUpperCase(),
      price: Number(draft.price) || 0,
      picture: draft.picture,
      client: draft.client,
      courier: draft.courier,
      qty: Number(draft.qty) || 1,
      date: draft.date,
    });
    setDraft({
      ...draft,
      name: '',
      sku: '',
      price: '24.90',
      qty: '100',
    });
    setModalOpen(false);
  };

  if (viewing) {
    const batchValue = viewing.price * viewing.qty;
    const relatedPurchases = purchases.filter(
      (po) => po.productName.toLowerCase() === viewing.name.toLowerCase()
    );
    const categoryLabel =
      PICTURE_OPTIONS.find((opt) => opt.value === viewing.picture)?.label || 'Test Strip';
    const stockPct = Math.min(100, Math.max(18, Math.round((viewing.qty / 500) * 100)));

    return (
      <div className="space-y-5">
        <DetailBackBar
          backLabel="Back to Products"
          onBack={() => setViewing(null)}
          actions={
            <button
              type="button"
              onClick={() => {
                onDeleteProduct(viewing.id);
                setViewing(null);
              }}
              className="cursor-pointer inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FFF1EC] hover:bg-[#FFE2D7] text-[#D9532A] text-xs font-semibold transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Delete Product</span>
            </button>
          }
        />

        {/* Hero Summary Card */}
        <div className="ts-soft-card rounded-[26px] p-5 sm:p-6 border border-white/75 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <ProductPicture variant={viewing.picture} className="w-16 h-16 rounded-2xl shrink-0" />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-white text-[#141517] font-mono text-[11px] font-semibold shadow-xs">
                  {viewing.sku}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#E4633B]/15 text-[#D9532A] text-[11px] font-semibold">
                  {categoryLabel}
                </span>
              </div>
              <h1 className="font-display text-[26px] sm:text-[32px] font-normal tracking-[-0.02em] text-[#141517] leading-tight mt-1.5">
                {viewing.name}
              </h1>
              <p className="text-xs text-[#6B7280] mt-1 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                <span>Added on {viewing.date}</span>
              </p>
            </div>
          </div>

          <div className="sm:text-right bg-white/80 rounded-[20px] px-5 py-3.5 shadow-xs">
            <p className="text-[11px] font-medium text-[#6B7280]">Total Inventory Value</p>
            <p className="font-display text-[28px] font-medium text-[#141517] leading-tight tabular-nums">
              ${batchValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
          </div>
        </div>

        {/* 4 KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <DetailStatCard
            label="Unit Price"
            value={`$${viewing.price.toFixed(2)}`}
            sublabel="Per sealed box"
            icon={DollarSign}
            accent
          />
          <DetailStatCard
            label="Stock On Hand"
            value={`${viewing.qty} boxes`}
            sublabel="Ready for dispatch"
            icon={Boxes}
          />
          <DetailStatCard
            label="Related Orders"
            value={relatedPurchases.length}
            sublabel="Matching purchase orders"
            icon={ShoppingBag}
          />
          <DetailStatCard
            label="Assigned Courier"
            value={viewing.courier}
            sublabel={`Client: ${viewing.client}`}
            icon={Truck}
          />
        </div>

        {/* Rich Detail Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.15fr_0.75fr] gap-4">
          {/* Batch & Allocation Specs */}
          <div className="ts-white-card rounded-[24px] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-[#141517]">Batch &amp; Allocation</h2>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#15803D] bg-[#DCFCE7] px-2.5 py-0.5 rounded-full">
                <CheckCircle2 className="w-3 h-3" />
                Verified
              </span>
            </div>

            <div className="space-y-2.5 text-xs bg-[#F5F5F6] rounded-2xl p-4">
              <div className="flex justify-between gap-3">
                <span className="text-[#6B7280]">SKU Code</span>
                <strong className="font-mono text-[#141517]">{viewing.sku}</strong>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-[#6B7280]">Strip Category</span>
                <strong className="text-[#141517]">{categoryLabel}</strong>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-[#6B7280]">Storage Range</span>
                <strong className="text-[#141517]">15°C – 30°C (Dry)</strong>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-[#6B7280]">Moisture Seal</span>
                <strong className="text-[#15803D]">Intact / Passed</strong>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="rounded-2xl border border-zinc-100 p-3 flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-full bg-[#FFF1EC] text-[#E4633B] flex items-center justify-center shrink-0">
                  <Users className="w-3.5 h-3.5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] text-[#6B7280]">Primary Client</p>
                  <p className="text-xs font-semibold text-[#141517] truncate">{viewing.client}</p>
                </div>
              </div>
              <div className="rounded-2xl border border-zinc-100 p-3 flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-full bg-[#F4F4F5] text-[#141517] flex items-center justify-center shrink-0">
                  <Truck className="w-3.5 h-3.5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] text-[#6B7280]">Courier Partner</p>
                  <p className="text-xs font-semibold text-[#141517] truncate">{viewing.courier}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Related Purchase Orders */}
          <div className="ts-white-card rounded-[24px] p-5 flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-semibold text-[#141517]">Purchase Order History</h2>
                <span className="text-[11px] text-[#6B7280]">{relatedPurchases.length} records</span>
              </div>

              {relatedPurchases.length === 0 ? (
                <div className="rounded-2xl bg-[#F5F5F6] p-6 text-center text-xs text-[#6B7280]">
                  No purchase orders recorded for this SKU yet.
                </div>
              ) : (
                <div className="space-y-2.5">
                  {relatedPurchases.map((po) => (
                    <div
                      key={po.id}
                      className="rounded-2xl bg-[#F8F8F9] hover:bg-[#F2F2F4] transition-colors p-3 flex items-center justify-between gap-3 text-xs"
                    >
                      <div className="min-w-0">
                        <p className="font-mono font-semibold text-[#141517]">{po.id}</p>
                        <p className="text-[11px] text-[#6B7280] truncate">
                          {po.client} · {po.purchaseDate}
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="font-semibold text-[#141517] tabular-nums">
                          ${(po.price * po.qty).toLocaleString()}
                        </p>
                        <p className="text-[11px] text-[#6B7280] tabular-nums">{po.qty} boxes</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="pt-2 border-t border-zinc-100 flex items-center justify-between text-[11px] text-[#6B7280]">
              <span>Last logged activity</span>
              <span className="font-medium text-[#141517]">{viewing.date}</span>
            </div>
          </div>

          {/* Dark Quality & Readiness Card */}
          <div className="cursor-pointer rounded-[24px] p-5 text-white flex flex-col justify-between bg-gradient-to-b from-[#454648] to-[#262729] shadow-[0_12px_28px_rgba(0,0,0,0.12)]">
            <div className="flex items-center justify-between">
              <span className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center">
                <ShieldCheck className="w-4 h-4 text-[#F0734B]" />
              </span>
              <span className="text-[11px] text-white/70">Batch Health</span>
            </div>

            <div className="my-4">
              <p className="text-[11px] text-white/65">Stock Capacity</p>
              <p className="font-display text-[28px] font-medium leading-tight mt-1 tabular-nums">
                {stockPct}%
              </p>
              <div className="mt-3 h-2.5 rounded-full bg-white/15 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#EE6E45] to-[#F0734B]"
                  style={{ width: `${stockPct}%` }}
                />
              </div>
            </div>

            <div className="flex items-center gap-2 text-[11px] text-white/75">
              <Package className="w-3.5 h-3.5 text-[#F0734B]" />
              <span>Ready for NC dispatch</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-[32px] font-normal tracking-[-0.02em] text-[#141517] leading-none">
            Products
          </h1>
          <p className="text-xs text-[#6B7280] mt-2">
            Manage Test Strip inventory SKUs, client allocations, and courier assignments
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Search className="w-4 h-4 text-[#8E9096] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products or SKU..."
              className="rounded-full bg-white pl-9 pr-4 py-2.5 text-xs text-[#141517] shadow-xs w-56 focus:outline-none focus:ring-2 focus:ring-[#E4633B]/30"
            />
          </div>

          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#EE6E45] to-[#DF582E] hover:opacity-95 text-white text-xs font-medium shadow-[0_8px_18px_rgba(228,99,59,0.28)] transition-all whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Product</span>
          </button>
        </div>
      </div>

      {/* Table View */}
      <div className="ts-white-card rounded-[24px] p-4 sm:p-5 overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[920px]">
          <thead>
            <tr className="text-[11.5px] font-semibold text-[#6B7280] bg-[#F4F4F5]">
              <th className="py-3 px-3.5 rounded-l-xl">Name</th>
              <th className="py-3 px-3.5">SKU</th>
              <th className="py-3 px-3.5">Price</th>
              <th className="py-3 px-3.5">Picture</th>
              <th className="py-3 px-3.5">Client</th>
              <th className="py-3 px-3.5">Courier</th>
              <th className="py-3 px-3.5">Qty</th>
              <th className="py-3 px-3.5">Date</th>
              <th className="py-3 px-3.5 rounded-r-xl text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100 text-xs">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={9} className="py-10 text-center text-[#6B7280]">
                  No products found matching your search.
                </td>
              </tr>
            ) : (
              filtered.map((item) => (
                <tr
                  key={item.id}
                  onClick={() => setViewing(item)}
                  className="cursor-pointer hover:bg-[#FAFAFA] transition-colors"
                >
                  <td className="py-3.5 px-3.5 font-semibold text-[#141517]">{item.name}</td>
                  <td className="py-3.5 px-3.5 text-[#4B4C50] font-mono text-[11.5px] tabular-nums">
                    {item.sku}
                  </td>
                  <td className="py-3.5 px-3.5 font-medium text-[#141517] tabular-nums">
                    ${item.price.toFixed(2)}
                  </td>
                  <td className="py-3.5 px-3.5">
                    <ProductPicture variant={item.picture} className="w-9 h-9" />
                  </td>
                  <td className="py-3.5 px-3.5 text-[#4B4C50]">{item.client}</td>
                  <td className="py-3.5 px-3.5 text-[#4B4C50]">{item.courier}</td>
                  <td className="py-3.5 px-3.5 font-medium text-[#141517] tabular-nums">
                    {item.qty}
                  </td>
                  <td className="py-3.5 px-3.5 text-[#6B7280] tabular-nums whitespace-nowrap">
                    {item.date}
                  </td>
                  <td className="py-3.5 px-3.5 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setViewing(item);
                        }}
                        aria-label={`View ${item.name}`}
                        className="cursor-pointer w-8 h-8 rounded-full bg-[#F4F4F5] hover:bg-[#E7E7E9] text-[#18191B] inline-flex items-center justify-center transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteProduct(item.id);
                        }}
                        aria-label={`Delete ${item.name}`}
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

      {/* Add Product Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
          <div role="dialog" aria-modal="true" className="w-full max-w-lg bg-white rounded-[26px] p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-xl font-medium text-[#141517]">Add Product</h2>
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
                <div>
                  <label className="block text-[11px] font-medium text-[#6B7280] mb-1">
                    Product Name
                  </label>
                  <input
                    type="text"
                    required
                    value={draft.name}
                    onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                    placeholder="e.g. GlucoCheck Ultra Strips"
                    className="w-full rounded-xl bg-[#F4F4F5] px-3.5 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-[#E4633B]/30"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-[#6B7280] mb-1">SKU</label>
                  <input
                    type="text"
                    required
                    value={draft.sku}
                    onChange={(e) => setDraft({ ...draft, sku: e.target.value })}
                    placeholder="e.g. TS-GLC-200"
                    className="w-full rounded-xl bg-[#F4F4F5] px-3.5 py-2.5 text-xs uppercase focus:outline-none focus:ring-2 focus:ring-[#E4633B]/30"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-[#6B7280] mb-1">
                    Price ($)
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
                <div>
                  <label className="block text-[11px] font-medium text-[#6B7280] mb-1">
                    Picture Style
                  </label>
                  <select
                    value={draft.picture}
                    onChange={(e) =>
                      setDraft({ ...draft, picture: e.target.value as StripImageVariant })
                    }
                    className="w-full rounded-xl bg-[#F4F4F5] px-3.5 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-[#E4633B]/30"
                  >
                    {PICTURE_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-[#6B7280] mb-1">Date</label>
                  <input
                    type="text"
                    value={draft.date}
                    onChange={(e) => setDraft({ ...draft, date: e.target.value })}
                    className="w-full rounded-xl bg-[#F4F4F5] px-3.5 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-[#E4633B]/30"
                  />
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
                  Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
