export type NavPage =
  | 'dashboard'
  | 'products'
  | 'clients'
  | 'couriers'
  | 'purchases'
  | 'settings';

export type SummaryPeriod = 'Daily' | 'Weekly' | 'Monthly';

export type SettingsTab = 'profile' | 'security';

export type StripImageVariant =
  | 'glucose'
  | 'ketone'
  | 'urinalysis'
  | 'water'
  | 'ph'
  | 'cholesterol';

export interface ProductItem {
  id: string;
  name: string;
  sku: string;
  price: number;
  picture: StripImageVariant;
  client: string;
  courier: string;
  qty: number;
  date: string;
}

export interface ClientItem {
  id: string;
  name: string;
  number: string;
  email: string;
  address: string;
  city: string;
  totalProducts: number;
  lastPurchaseDate: string;
}

export interface CourierItem {
  id: string;
  name: string;
  number: string;
  email: string;
  address: string;
  city: string;
  lastPurchaseDate: string;
  status: 'Active' | 'Inactive';
}

export interface PurchaseItem {
  id: string;
  productName: string;
  picture: StripImageVariant;
  client: string;
  courier: string;
  price: number;
  qty: number;
  purchaseDate: string;
}

export interface ProfileSettings {
  fullName: string;
  email: string;
  role: string;
  phone: string;
  company: string;
}

export interface ChatBubbleMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  time?: string;
  activities?: { label: string; value: string; progress: number }[];
}
