import React, { useState } from 'react';
import {
  INITIAL_CLIENTS,
  INITIAL_COURIERS,
  INITIAL_PRODUCTS,
  INITIAL_PROFILE,
  INITIAL_PURCHASES,
} from './data/testStripData';
import {
  ClientItem,
  CourierItem,
  NavPage,
  ProductItem,
  ProfileSettings,
  PurchaseItem,
} from './types';
import { TestStripSidebar } from './components/TestStripSidebar';
import { DashboardHome } from './components/DashboardHome';
import { ProductsPage } from './components/ProductsPage';
import { ClientsPage } from './components/ClientsPage';
import { CouriersPage } from './components/CouriersPage';
import { PurchasesPage } from './components/PurchasesPage';
import { SettingsView } from './components/SettingsView';
import { LoginPage } from './components/LoginPage';

export default function App() {
  const [isLoggedOut, setIsLoggedOut] = useState(false);
  const [activePage, setActivePage] = useState<NavPage>('dashboard');
  const [products, setProducts] = useState<ProductItem[]>(INITIAL_PRODUCTS);
  const [clients, setClients] = useState<ClientItem[]>(INITIAL_CLIENTS);
  const [couriers, setCouriers] = useState<CourierItem[]>(INITIAL_COURIERS);
  const [purchases, setPurchases] = useState<PurchaseItem[]>(INITIAL_PURCHASES);
  const [profile, setProfile] = useState<ProfileSettings>(INITIAL_PROFILE);

  const handleAddProduct = (product: ProductItem) => {
    setProducts((prev) => [product, ...prev]);
  };

  const handleDeleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const handleAddClient = (client: ClientItem) => {
    setClients((prev) => [client, ...prev]);
  };

  const handleDeleteClient = (id: string) => {
    setClients((prev) => prev.filter((c) => c.id !== id));
  };

  const handleAddCourier = (courier: CourierItem) => {
    setCouriers((prev) => [courier, ...prev]);
  };

  const handleToggleCourierStatus = (id: string) => {
    setCouriers((prev) =>
      prev.map((c) =>
        c.id === id
          ? { ...c, status: c.status === 'Active' ? 'Inactive' : 'Active' }
          : c
      )
    );
  };

  const handleDeleteCourier = (id: string) => {
    setCouriers((prev) => prev.filter((c) => c.id !== id));
  };

  const handleAddPurchase = (purchase: PurchaseItem) => {
    setPurchases((prev) => [purchase, ...prev]);
  };

  const handleDeletePurchase = (id: string) => {
    setPurchases((prev) => prev.filter((p) => p.id !== id));
  };

  if (isLoggedOut) {
    return (
      <LoginPage
        defaultEmail={profile.email}
        onLogin={(email) => {
          setProfile((prev) => ({ ...prev, email }));
          setActivePage('dashboard');
          setIsLoggedOut(false);
        }}
      />
    );
  }

  return (
    <div className="min-h-screen lg:h-screen lg:overflow-hidden ts-outer-canvas p-3 sm:p-5 lg:p-6 ">
      <div className="w-full  flex flex-col lg:flex-row gap-4 lg:gap-5 items-stretch lg:h-full">
        <TestStripSidebar
          activePage={activePage}
          onSelectPage={setActivePage}
          onLogout={() => setIsLoggedOut(true)}
        />

        <main className="flex-1 min-w-0 ts-main-shell rounded-[30px] p-5 sm:p-7 flex flex-col lg:h-full lg:overflow-y-auto">
          {activePage === 'dashboard' && (
            <DashboardHome
              productsCount={products.length}
              clientsCount={clients.length}
              purchasesCount={purchases.length}
              onNavigate={setActivePage}
            />
          )}

          {activePage === 'products' && (
            <ProductsPage
              products={products}
              clients={clients}
              couriers={couriers}
              purchases={purchases}
              onAddProduct={handleAddProduct}
              onDeleteProduct={handleDeleteProduct}
            />
          )}

          {activePage === 'clients' && (
            <ClientsPage
              clients={clients}
              products={products}
              purchases={purchases}
              onAddClient={handleAddClient}
              onDeleteClient={handleDeleteClient}
            />
          )}

          {activePage === 'couriers' && (
            <CouriersPage
              couriers={couriers}
              products={products}
              purchases={purchases}
              onAddCourier={handleAddCourier}
              onToggleStatus={handleToggleCourierStatus}
              onDeleteCourier={handleDeleteCourier}
            />
          )}

          {activePage === 'purchases' && (
            <PurchasesPage
              purchases={purchases}
              products={products}
              clients={clients}
              couriers={couriers}
              onAddPurchase={handleAddPurchase}
              onDeletePurchase={handleDeletePurchase}
            />
          )}

          {activePage === 'settings' && (
            <SettingsView profile={profile} onSaveProfile={setProfile} />
          )}
        </main>
      </div>
    </div>
  );
}
