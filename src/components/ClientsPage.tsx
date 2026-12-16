import React, { useState } from 'react';
import {
  Building2,
  Calendar,
  CheckCircle2,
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
  X,
} from 'lucide-react';
import { ClientItem, ProductItem, PurchaseItem } from '../types';
import { DetailBackBar, DetailStatCard } from './DetailShared';
import { ProductPicture } from './TestStripVisuals';

interface ClientsPageProps {
  clients: ClientItem[];
  products: ProductItem[];
  purchases: PurchaseItem[];
  onAddClient: (client: ClientItem) => void;
  onDeleteClient: (id: string) => void;
}

export function ClientsPage({
  clients,
  products,
  purchases,
  onAddClient,
  onDeleteClient,
}: ClientsPageProps) {
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [viewing, setViewing] = useState<ClientItem | null>(null);

  const [draft, setDraft] = useState({
    name: '',
    number: '',
    email: '',
    address: '',
    city: '',
    totalProducts: '50',
    lastPurchaseDate: '12 Jul, 2024',
  });

  const filtered = clients.filter((c) => {
    const q = search.trim().toLowerCase();
    return (
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.email.toLowerCase().includes(q) ||
      c.city.toLowerCase().includes(q) ||
      c.number.toLowerCase().includes(q)
    );
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.name.trim() || !draft.email.trim()) return;
    onAddClient({
      id: `CL-${Date.now()}`,
      name: draft.name.trim(),
      number: draft.number.trim() || '(480) 555-0199',
      email: draft.email.trim(),
      address: draft.address.trim() || '100 Main St',
      city: draft.city.trim() || 'Austin',
      totalProducts: Number(draft.totalProducts) || 0,
      lastPurchaseDate: draft.lastPurchaseDate,
    });
    setDraft({
      name: '',
      number: '',
      email: '',
      address: '',
      city: '',
      totalProducts: '50',
      lastPurchaseDate: '12 Jul, 2024',
    });
    setModalOpen(false);
  };

  if (viewing) {
    const clientPurchases = purchases.filter(
      (po) => po.client.toLowerCase() === viewing.name.toLowerCase()
    );
    const clientProducts = products.filter(
      (p) => p.client.toLowerCase() === viewing.name.toLowerCase()
    );
    const totalSpent = clientPurchases.reduce(
      (sum, po) => sum + po.price * po.qty,
      0
    );
    const initials = viewing.name
      .split(' ')
      .map((w) => w[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();

    return (
      <div className="space-y-5">
        <DetailBackBar
          backLabel="Back to Clients"
          onBack={() => setViewing(null)}
          actions={
            <button
              type="button"
              onClick={() => {
                onDeleteClient(viewing.id);
                setViewing(null);
              }}
              className="cursor-pointer inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FFF1EC] hover:bg-[#FFE2D7] text-[#D9532A] text-xs font-semibold transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Delete Client</span>
            </button>
          }
        />

        {/* Hero Profile Card */}
        <div className="ts-soft-card rounded-[26px] p-5 sm:p-6 border border-white/75 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#EE6E45] to-[#DF582E] text-white font-display text-xl font-medium flex items-center justify-center shadow-[0_8px_18px_rgba(228,99,59,0.28)] shrink-0">
              {initials}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-[#DCFCE7] text-[#15803D] text-[11px] font-semibold">
                  Active Partner
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-white text-[#4B4C50] text-[11px] font-medium shadow-xs">
                  {viewing.city}
                </span>
              </div>
              <h1 className="font-display text-[26px] sm:text-[32px] font-normal tracking-[-0.02em] text-[#141517] leading-tight mt-1.5">
                {viewing.name}
              </h1>
              <p className="text-xs text-[#6B7280] mt-1 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                <span>
                  {viewing.address}, {viewing.city}
                </span>
              </p>
            </div>
          </div>

          <div className="sm:text-right bg-white/80 rounded-[20px] px-5 py-3.5 shadow-xs">
            <p className="text-[11px] font-medium text-[#6B7280]">Recorded Order Value</p>
            <p className="font-display text-[28px] font-medium text-[#141517] leading-tight tabular-nums">
              ${totalSpent.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
          </div>
        </div>

        {/* 4 KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <DetailStatCard
            label="Total Products"
            value={viewing.totalProducts}
            sublabel="Allocated units"
            icon={Package}
            accent
          />
          <DetailStatCard
            label="Purchase Orders"
            value={clientPurchases.length}
            sublabel="Logged transactions"
            icon={ShoppingBag}
          />
          <DetailStatCard
            label="Total Order Spend"
            value={`$${totalSpent.toLocaleString()}`}
            sublabel="From recorded orders"
            icon={DollarSign}
          />
          <DetailStatCard
            label="Last Purchase"
            value={viewing.lastPurchaseDate}
            sublabel="Most recent activity"
            icon={Calendar}
          />
        </div>

        {/* Rich Detail Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.25fr_0.75fr] gap-4">
          {/* Contact & Billing Card */}
          <div className="ts-white-card rounded-[24px] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-[#141517]">Contact &amp; Billing</h2>
              <Building2 className="w-4 h-4 text-[#6B7280]" />
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex items-center gap-3 p-3 rounded-2xl bg-[#F5F5F6]">
                <span className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#E4633B] shrink-0">
                  <Phone className="w-3.5 h-3.5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] text-[#6B7280]">Phone Number</p>
                  <p className="font-semibold text-[#141517] tabular-nums">{viewing.number}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-2xl bg-[#F5F5F6]">
                <span className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#E4633B] shrink-0">
                  <Mail className="w-3.5 h-3.5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] text-[#6B7280]">Email Address</p>
                  <p className="font-semibold text-[#141517] truncate">{viewing.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-2xl bg-[#F5F5F6]">
                <span className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#141517] shrink-0">
                  <MapPin className="w-3.5 h-3.5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] text-[#6B7280]">Billing Address</p>
                  <p className="font-semibold text-[#141517] truncate">
                    {viewing.address}, {viewing.city}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Purchase History & Assigned SKUs */}
          <div className="ts-white-card rounded-[24px] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-[#141517]">Recent Orders &amp; SKUs</h2>
              <span className="text-[11px] text-[#6B7280]">
                {clientPurchases.length} orders · {clientProducts.length} SKUs
              </span>
            </div>

            {clientPurchases.length === 0 && clientProducts.length === 0 ? (
              <div className="rounded-2xl bg-[#F5F5F6] p-6 text-center text-xs text-[#6B7280]">
                No linked orders or products found for this client yet.
              </div>
            ) : (
              <div className="space-y-2.5">
                {clientPurchases.map((po) => (
                  <div
                    key={po.id}
                    className="rounded-2xl bg-[#F8F8F9] p-3 flex items-center justify-between gap-3 text-xs"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <ProductPicture variant={po.picture} className="w-8 h-8 rounded-lg shrink-0" />
                      <div className="min-w-0">
                        <p className="font-semibold text-[#141517] truncate">{po.productName}</p>
                        <p className="text-[11px] text-[#6B7280] truncate">
                          {po.id} · {po.purchaseDate}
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

                {clientProducts.map((prod) => (
                  <div
                    key={prod.id}
                    className="rounded-2xl border border-zinc-100 p-3 flex items-center justify-between gap-3 text-xs"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <ProductPicture variant={prod.picture} className="w-8 h-8 rounded-lg shrink-0" />
                      <div className="min-w-0">
                        <p className="font-semibold text-[#141517] truncate">{prod.name}</p>
                        <p className="text-[11px] font-mono text-[#6B7280]">{prod.sku}</p>
                      </div>
                    </div>
                    <span className="text-[11px] font-semibold text-[#E4633B] tabular-nums shrink-0">
                      {prod.qty} in stock
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Dark Account Standing Card */}
          <div className="cursor-pointer rounded-[24px] p-5 text-white flex flex-col justify-between bg-gradient-to-b from-[#454648] to-[#262729] shadow-[0_12px_28px_rgba(0,0,0,0.12)]">
            <div className="flex items-center justify-between">
              <span className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center">
                <CheckCircle2 className="w-4 h-4 text-[#F0734B]" />
              </span>
              <span className="text-[11px] text-white/70">Account Standing</span>
            </div>

            <div className="my-4">
              <p className="text-[11px] text-white/65">Fulfillment Score</p>
              <p className="font-display text-[28px] font-medium leading-tight mt-1 tabular-nums">
                98%
              </p>
              <div className="mt-3 h-2.5 rounded-full bg-white/15 overflow-hidden">
                <div className="h-full w-[98%] rounded-full bg-gradient-to-r from-[#EE6E45] to-[#F0734B]" />
              </div>
            </div>

            <p className="text-[11px] text-white/75">
              Verified partner · Net 15 terms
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
            Clients
          </h1>
          <p className="text-xs text-[#6B7280] mt-2">
            Healthcare clinics, pharmacies, and lab partners ordering Test Strips
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Search className="w-4 h-4 text-[#8E9096] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search clients or city..."
              className="rounded-full bg-white pl-9 pr-4 py-2.5 text-xs text-[#141517] shadow-xs w-56 focus:outline-none focus:ring-2 focus:ring-[#E4633B]/30"
            />
          </div>

          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#EE6E45] to-[#DF582E] hover:opacity-95 text-white text-xs font-medium shadow-[0_8px_18px_rgba(228,99,59,0.28)] transition-all whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Clients</span>
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="ts-white-card rounded-[24px] p-4 sm:p-5 overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[920px]">
          <thead>
            <tr className="text-[11.5px] font-semibold text-[#6B7280] bg-[#F4F4F5]">
              <th className="py-3 px-3.5 rounded-l-xl">Name</th>
              <th className="py-3 px-3.5">Number</th>
              <th className="py-3 px-3.5">Email</th>
              <th className="py-3 px-3.5">Address</th>
              <th className="py-3 px-3.5">City</th>
              <th className="py-3 px-3.5">Total Products</th>
              <th className="py-3 px-3.5">Last Purchase Date</th>
              <th className="py-3 px-3.5 rounded-r-xl text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100 text-xs">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={8} className="py-10 text-center text-[#6B7280]">
                  No clients match your search.
                </td>
              </tr>
            ) : (
              filtered.map((client) => (
                <tr
                  key={client.id}
                  onClick={() => setViewing(client)}
                  className="cursor-pointer hover:bg-[#FAFAFA] transition-colors"
                >
                  <td className="py-3.5 px-3.5 font-semibold text-[#141517]">{client.name}</td>
                  <td className="py-3.5 px-3.5 text-[#4B4C50] tabular-nums whitespace-nowrap">
                    {client.number}
                  </td>
                  <td className="py-3.5 px-3.5 text-[#4B4C50]">{client.email}</td>
                  <td className="py-3.5 px-3.5 text-[#4B4C50]">{client.address}</td>
                  <td className="py-3.5 px-3.5 text-[#4B4C50]">{client.city}</td>
                  <td className="py-3.5 px-3.5 font-medium text-[#141517] tabular-nums">
                    {client.totalProducts}
                  </td>
                  <td className="py-3.5 px-3.5 text-[#6B7280] tabular-nums whitespace-nowrap">
                    {client.lastPurchaseDate}
                  </td>
                  <td className="py-3.5 px-3.5 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setViewing(client);
                        }}
                        aria-label={`View ${client.name}`}
                        className="cursor-pointer w-8 h-8 rounded-full bg-[#F4F4F5] hover:bg-[#E7E7E9] text-[#18191B] inline-flex items-center justify-center transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteClient(client.id);
                        }}
                        aria-label={`Delete ${client.name}`}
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

      {/* Add Clients Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
          <div role="dialog" aria-modal="true" className="w-full max-w-lg bg-white rounded-[26px] p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-xl font-medium text-[#141517]">Add Clients</h2>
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
                    Client Name
                  </label>
                  <input
                    type="text"
                    required
                    value={draft.name}
                    onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                    placeholder="e.g. Horizon Clinic"
                    className="w-full rounded-xl bg-[#F4F4F5] px-3.5 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-[#E4633B]/30"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-[#6B7280] mb-1">
                    Phone Number
                  </label>
                  <input
                    type="text"
                    required
                    value={draft.number}
                    onChange={(e) => setDraft({ ...draft, number: e.target.value })}
                    placeholder="(480) 555-0144"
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
                    placeholder="orders@clinic.com"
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
                    placeholder="Phoenix"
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
                    placeholder="Street address"
                    className="w-full rounded-xl bg-[#F4F4F5] px-3.5 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-[#E4633B]/30"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-[#6B7280] mb-1">
                    Total Products
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={draft.totalProducts}
                    onChange={(e) => setDraft({ ...draft, totalProducts: e.target.value })}
                    className="w-full rounded-xl bg-[#F4F4F5] px-3.5 py-2.5 text-xs tabular-nums focus:outline-none focus:ring-2 focus:ring-[#E4633B]/30"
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
                  Save Client
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
