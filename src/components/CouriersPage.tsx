import React, { useState } from 'react';
import {
  Activity,
  Calendar,
  DollarSign,
  Eye,
  Mail,
  MapPin,
  Package,
  Phone,
  Plus,
  Search,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { CourierItem, ProductItem, PurchaseItem } from '../types';
import { DetailBackBar, DetailStatCard } from './DetailShared';
import { AdminAvatar, ProductPicture } from './TestStripVisuals';

interface CouriersPageProps {
  couriers: CourierItem[];
  products: ProductItem[];
  purchases: PurchaseItem[];
  onAddCourier: (courier: CourierItem) => void;
  onToggleStatus: (id: string) => void;
  onDeleteCourier: (id: string) => void;
}

export function CouriersPage({
  couriers,
  products,
  purchases,
  onAddCourier,
  onToggleStatus,
  onDeleteCourier,
}: CouriersPageProps) {
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [viewing, setViewing] = useState<CourierItem | null>(null);

  const [draft, setDraft] = useState({
    name: '',
    number: '',
    email: '',
    address: '',
    city: '',
    lastPurchaseDate: '12 Jul, 2024',
    status: 'Active' as 'Active' | 'Inactive',
  });

  const filtered = couriers.filter((c) => {
    const q = search.trim().toLowerCase();
    return (
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.email.toLowerCase().includes(q) ||
      c.city.toLowerCase().includes(q) ||
      c.status.toLowerCase().includes(q)
    );
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.name.trim() || !draft.email.trim()) return;
    onAddCourier({
      id: `CR-${Date.now()}`,
      name: draft.name.trim(),
      number: draft.number.trim() || '(800) 555-0192',
      email: draft.email.trim(),
      address: draft.address.trim() || '500 Hub Blvd',
      city: draft.city.trim() || 'Dallas',
      lastPurchaseDate: draft.lastPurchaseDate,
      status: draft.status,
    });
    setDraft({
      name: '',
      number: '',
      email: '',
      address: '',
      city: '',
      lastPurchaseDate: '12 Jul, 2024',
      status: 'Active',
    });
    setModalOpen(false);
  };

  if (viewing) {
    const currentCourier =
      couriers.find((c) => c.id === viewing.id) || viewing;
    const isActive = currentCourier.status === 'Active';
    const courierPurchases = purchases.filter(
      (po) => po.courier.toLowerCase() === currentCourier.name.toLowerCase()
    );
    const courierProducts = products.filter(
      (p) => p.courier.toLowerCase() === currentCourier.name.toLowerCase()
    );
    const totalHandledValue = courierPurchases.reduce(
      (sum, po) => sum + po.price * po.qty,
      0
    );
    const totalUnits = courierPurchases.reduce((sum, po) => sum + po.qty, 0);

    return (
      <div className="space-y-5">
        <DetailBackBar
          backLabel="Back to Couriers"
          onBack={() => setViewing(null)}
          actions={
            <>
              <button
                type="button"
                onClick={() => onToggleStatus(currentCourier.id)}
                className={`cursor-pointer inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition-colors ${
                  isActive
                    ? 'bg-[#DCFCE7] hover:bg-[#BBF7D0] text-[#15803D]'
                    : 'bg-white hover:bg-[#F4F4F5] text-[#4B4C50]'
                }`}
              >
                <Activity className="w-3.5 h-3.5" />
                <span>{isActive ? 'Set Inactive' : 'Set Active'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onDeleteCourier(currentCourier.id);
                  setViewing(null);
                }}
                className="cursor-pointer inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FFF1EC] hover:bg-[#FFE2D7] text-[#D9532A] text-xs font-semibold transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete Courier</span>
              </button>
            </>
          }
        />

        {/* Hero Profile Card */}
        <div className="ts-soft-card rounded-[26px] p-5 sm:p-6 border border-white/75 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <AdminAvatar className="w-16 h-16 rounded-2xl shrink-0" />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                    isActive
                      ? 'bg-[#DCFCE7] text-[#15803D]'
                      : 'bg-white text-[#6B7280]'
                  }`}
                >
                  {currentCourier.status}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-white text-[#4B4C50] text-[11px] font-medium shadow-xs">
                  {currentCourier.city} Hub
                </span>
              </div>
              <h1 className="font-display text-[26px] sm:text-[32px] font-normal tracking-[-0.02em] text-[#141517] leading-tight mt-1.5">
                {currentCourier.name}
              </h1>
              <p className="text-xs text-[#6B7280] mt-1 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                <span>
                  {currentCourier.address}, {currentCourier.city}
                </span>
              </p>
            </div>
          </div>

          <div className="sm:text-right bg-white/80 rounded-[20px] px-5 py-3.5 shadow-xs">
            <p className="text-[11px] font-medium text-[#6B7280]">Total Value Handled</p>
            <p className="font-display text-[28px] font-medium text-[#141517] leading-tight tabular-nums">
              ${totalHandledValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
          </div>
        </div>

        {/* 4 KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <DetailStatCard
            label="Logistics Status"
            value={currentCourier.status}
            sublabel="Live dispatch availability"
            icon={Truck}
            accent
          />
          <DetailStatCard
            label="Assigned Deliveries"
            value={courierPurchases.length}
            sublabel="Purchase orders"
            icon={ShoppingBag}
          />
          <DetailStatCard
            label="Units Delivered"
            value={`${totalUnits} boxes`}
            sublabel={`${courierProducts.length} active SKUs`}
            icon={Package}
          />
          <DetailStatCard
            label="Last Dispatch"
            value={currentCourier.lastPurchaseDate}
            sublabel="Most recent pickup"
            icon={Calendar}
          />
        </div>

        {/* Rich Detail Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.25fr_0.75fr] gap-4">
          {/* Dispatch & Contact Card */}
          <div className="ts-white-card rounded-[24px] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-[#141517]">Dispatch &amp; Contact</h2>
              <Truck className="w-4 h-4 text-[#6B7280]" />
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex items-center gap-3 p-3 rounded-2xl bg-[#F5F5F6]">
                <span className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#E4633B] shrink-0">
                  <Phone className="w-3.5 h-3.5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] text-[#6B7280]">Dispatch Phone</p>
                  <p className="font-semibold text-[#141517] tabular-nums">{currentCourier.number}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-2xl bg-[#F5F5F6]">
                <span className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#E4633B] shrink-0">
                  <Mail className="w-3.5 h-3.5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] text-[#6B7280]">Logistics Email</p>
                  <p className="font-semibold text-[#141517] truncate">{currentCourier.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-2xl bg-[#F5F5F6]">
                <span className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#141517] shrink-0">
                  <MapPin className="w-3.5 h-3.5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] text-[#6B7280]">Hub Address</p>
                  <p className="font-semibold text-[#141517] truncate">
                    {currentCourier.address}, {currentCourier.city}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Assigned Shipments */}
          <div className="ts-white-card rounded-[24px] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-[#141517]">Assigned Shipments</h2>
              <span className="text-[11px] text-[#6B7280]">
                {courierPurchases.length} deliveries
              </span>
            </div>

            {courierPurchases.length === 0 && courierProducts.length === 0 ? (
              <div className="rounded-2xl bg-[#F5F5F6] p-6 text-center text-xs text-[#6B7280]">
                No shipments assigned to this courier yet.
              </div>
            ) : (
              <div className="space-y-2.5">
                {courierPurchases.map((po) => (
                  <div
                    key={po.id}
                    className="rounded-2xl bg-[#F8F8F9] p-3 flex items-center justify-between gap-3 text-xs"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <ProductPicture variant={po.picture} className="w-8 h-8 rounded-lg shrink-0" />
                      <div className="min-w-0">
                        <p className="font-semibold text-[#141517] truncate">
                          {po.productName} ({po.id})
                        </p>
                        <p className="text-[11px] text-[#6B7280] truncate">
                          Client: {po.client} · {po.purchaseDate}
                        </p>
                      </div>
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

          {/* Dark SLA Performance Card */}
          <div className="cursor-pointer rounded-[24px] p-5 text-white flex flex-col justify-between bg-gradient-to-b from-[#454648] to-[#262729] shadow-[0_12px_28px_rgba(0,0,0,0.12)]">
            <div className="flex items-center justify-between">
              <span className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center">
                <DollarSign className="w-4 h-4 text-[#F0734B]" />
              </span>
              <span className="text-[11px] text-white/70">SLA Performance</span>
            </div>

            <div className="my-4">
              <p className="text-[11px] text-white/65">On-Time Delivery</p>
              <p className="font-display text-[28px] font-medium leading-tight mt-1 tabular-nums">
                {isActive ? '99.2%' : 'Paused'}
              </p>
              <div className="mt-3 h-2.5 rounded-full bg-white/15 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#EE6E45] to-[#F0734B]"
                  style={{ width: isActive ? '99%' : '35%' }}
                />
              </div>
            </div>

            <p className="text-[11px] text-white/75">
              Temperature-controlled medical fleet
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
            Couriers
          </h1>
          <p className="text-xs text-[#6B7280] mt-2">
            Active medical logistics partners handling Test Strip deliveries
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Search className="w-4 h-4 text-[#8E9096] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search couriers or status..."
              className="rounded-full bg-white pl-9 pr-4 py-2.5 text-xs text-[#141517] shadow-xs w-56 focus:outline-none focus:ring-2 focus:ring-[#E4633B]/30"
            />
          </div>

          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#EE6E45] to-[#DF582E] hover:opacity-95 text-white text-xs font-medium shadow-[0_8px_18px_rgba(228,99,59,0.28)] transition-all whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Courier</span>
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="ts-white-card rounded-[24px] p-4 sm:p-5 overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[960px]">
          <thead>
            <tr className="text-[11.5px] font-semibold text-[#6B7280] bg-[#F4F4F5]">
              <th className="py-3 px-3.5 rounded-l-xl">Name</th>
              <th className="py-3 px-3.5">Number</th>
              <th className="py-3 px-3.5">Email</th>
              <th className="py-3 px-3.5">Address</th>
              <th className="py-3 px-3.5">City</th>
              <th className="py-3 px-3.5">Last Purchase Date</th>
              <th className="py-3 px-3.5">Status</th>
              <th className="py-3 px-3.5 rounded-r-xl text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100 text-xs">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={8} className="py-10 text-center text-[#6B7280]">
                  No couriers match your search.
                </td>
              </tr>
            ) : (
              filtered.map((courier) => {
                const isActive = courier.status === 'Active';
                return (
                  <tr
                    key={courier.id}
                    onClick={() => setViewing(courier)}
                    className="cursor-pointer hover:bg-[#FAFAFA] transition-colors"
                  >
                    <td className="py-3.5 px-3.5 font-semibold text-[#141517]">{courier.name}</td>
                    <td className="py-3.5 px-3.5 text-[#4B4C50] tabular-nums whitespace-nowrap">
                      {courier.number}
                    </td>
                    <td className="py-3.5 px-3.5 text-[#4B4C50]">{courier.email}</td>
                    <td className="py-3.5 px-3.5 text-[#4B4C50]">{courier.address}</td>
                    <td className="py-3.5 px-3.5 text-[#4B4C50]">{courier.city}</td>
                    <td className="py-3.5 px-3.5 text-[#6B7280] tabular-nums whitespace-nowrap">
                      {courier.lastPurchaseDate}
                    </td>
                    <td className="py-3.5 px-3.5">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleStatus(courier.id);
                        }}
                        title="Click to toggle status"
                        className={`cursor-pointer px-3 py-1 rounded-full text-[11px] font-semibold transition-colors ${
                          isActive
                            ? 'bg-[#DCFCE7] text-[#15803D]'
                            : 'bg-[#F4F4F5] text-[#6B7280]'
                        }`}
                      >
                        {courier.status}
                      </button>
                    </td>
                    <td className="py-3.5 px-3.5 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setViewing(courier);
                          }}
                          aria-label={`View ${courier.name}`}
                          className="cursor-pointer w-8 h-8 rounded-full bg-[#F4F4F5] hover:bg-[#E7E7E9] text-[#18191B] inline-flex items-center justify-center transition-colors"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onDeleteCourier(courier.id);
                          }}
                          aria-label={`Delete ${courier.name}`}
                          className="cursor-pointer w-8 h-8 rounded-full bg-[#FFF1EC] hover:bg-[#FFE2D7] text-[#D9532A] inline-flex items-center justify-center transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Add Courier Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
          <div role="dialog" aria-modal="true" className="w-full max-w-lg bg-white rounded-[26px] p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-xl font-medium text-[#141517]">Add Courier</h2>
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
                    Courier Name
                  </label>
                  <input
                    type="text"
                    required
                    value={draft.name}
                    onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                    placeholder="e.g. SwiftMed Express"
                    className="w-full rounded-xl bg-[#F4F4F5] px-3.5 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-[#E4633B]/30"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-[#6B7280] mb-1">
                    Contact Number
                  </label>
                  <input
                    type="text"
                    required
                    value={draft.number}
                    onChange={(e) => setDraft({ ...draft, number: e.target.value })}
                    placeholder="(800) 555-0192"
                    className="w-full rounded-xl bg-[#F4F4F5] px-3.5 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-[#E4633B]/30"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-[#6B7280] mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={draft.email}
                    onChange={(e) => setDraft({ ...draft, email: e.target.value })}
                    placeholder="dispatch@courier.com"
                    className="w-full rounded-xl bg-[#F4F4F5] px-3.5 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-[#E4633B]/30"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-[#6B7280] mb-1">City</label>
                  <input
                    type="text"
                    required
                    value={draft.city}
                    onChange={(e) => setDraft({ ...draft, city: e.target.value })}
                    placeholder="Dallas"
                    className="w-full rounded-xl bg-[#F4F4F5] px-3.5 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-[#E4633B]/30"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-medium text-[#6B7280] mb-1">
                    Address
                  </label>
                  <input
                    type="text"
                    required
                    value={draft.address}
                    onChange={(e) => setDraft({ ...draft, address: e.target.value })}
                    placeholder="Hub address"
                    className="w-full rounded-xl bg-[#F4F4F5] px-3.5 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-[#E4633B]/30"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-[#6B7280] mb-1">
                    Last Purchase Date
                  </label>
                  <input
                    type="text"
                    value={draft.lastPurchaseDate}
                    onChange={(e) => setDraft({ ...draft, lastPurchaseDate: e.target.value })}
                    className="w-full rounded-xl bg-[#F4F4F5] px-3.5 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-[#E4633B]/30"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-[#6B7280] mb-1">
                    Status
                  </label>
                  <select
                    value={draft.status}
                    onChange={(e) =>
                      setDraft({ ...draft, status: e.target.value as 'Active' | 'Inactive' })
                    }
                    className="w-full rounded-xl bg-[#F4F4F5] px-3.5 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-[#E4633B]/30"
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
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
                  Save Courier
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
