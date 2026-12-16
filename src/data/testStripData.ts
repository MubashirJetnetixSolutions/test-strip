import {
  ChatBubbleMessage,
  ClientItem,
  CourierItem,
  ProductItem,
  ProfileSettings,
  PurchaseItem,
  SummaryPeriod,
} from '../types';

export const INITIAL_PROFILE: ProfileSettings = {
  fullName: 'Daniel Carter',
  email: 'daniel@teststrip.io',
  role: 'Operations Manager',
  phone: '+1 (480) 555-0148',
  company: 'Test Strip Diagnostics Co.',
};

export const INITIAL_PRODUCTS: ProductItem[] = [
  {
    id: 'PRD-01',
    name: 'GlucoCheck Pro 50ct Strips',
    sku: 'TS-GLC-050',
    price: 29.5,
    picture: 'glucose',
    client: 'Apex Medical Clinic',
    courier: 'FedEx Priority Med',
    qty: 140,
    date: '12 Jul, 2024',
  },
  {
    id: 'PRD-02',
    name: 'KetoTrack Rapid Test Strips',
    sku: 'TS-KET-100',
    price: 24.0,
    picture: 'ketone',
    client: 'GreenValley Pharmacy',
    courier: 'DHL Express Health',
    qty: 95,
    date: '11 Jul, 2024',
  },
  {
    id: 'PRD-03',
    name: 'UroScan 10-Param Strips',
    sku: 'TS-URO-10P',
    price: 36.75,
    picture: 'urinalysis',
    client: 'Summit Diagnostics Lab',
    courier: 'QuickMed Logistics',
    qty: 210,
    date: '10 Jul, 2024',
  },
  {
    id: 'PRD-04',
    name: 'AquaPure 16-in-1 Water Strips',
    sku: 'TS-WTR-016',
    price: 18.9,
    picture: 'water',
    client: 'ClearWater Municipal',
    courier: 'UPS ColdChain',
    qty: 320,
    date: '09 Jul, 2024',
  },
  {
    id: 'PRD-05',
    name: 'pH Balance Lab Strip Pack',
    sku: 'TS-PHB-200',
    price: 15.25,
    picture: 'ph',
    client: 'WestCare Hospital',
    courier: 'FedEx Priority Med',
    qty: 180,
    date: '08 Jul, 2024',
  },
];

export const INITIAL_CLIENTS: ClientItem[] = [
  {
    id: 'CL-01',
    name: 'Apex Medical Clinic',
    number: '(480) 555-0103',
    email: 'orders@apexmedical.com',
    address: '412 Oakridge Ave, Ste 200',
    city: 'Phoenix',
    totalProducts: 140,
    lastPurchaseDate: '12 Jul, 2024',
  },
  {
    id: 'CL-02',
    name: 'GreenValley Pharmacy',
    number: '(512) 555-0188',
    email: 'supply@greenvalleyrx.com',
    address: '89 Congress Blvd',
    city: 'Austin',
    totalProducts: 95,
    lastPurchaseDate: '11 Jul, 2024',
  },
  {
    id: 'CL-03',
    name: 'Summit Diagnostics Lab',
    number: '(303) 555-0142',
    email: 'procurement@summitlab.org',
    address: '1540 Blake St',
    city: 'Denver',
    totalProducts: 210,
    lastPurchaseDate: '10 Jul, 2024',
  },
  {
    id: 'CL-04',
    name: 'ClearWater Municipal',
    number: '(206) 555-0194',
    email: 'lab@clearwatergov.us',
    address: '720 Harbor Way',
    city: 'Seattle',
    totalProducts: 320,
    lastPurchaseDate: '09 Jul, 2024',
  },
  {
    id: 'CL-05',
    name: 'WestCare Hospital',
    number: '(205) 555-0167',
    email: 'inventory@westcare.org',
    address: '305 University Pkwy',
    city: 'Tuscaloosa',
    totalProducts: 180,
    lastPurchaseDate: '08 Jul, 2024',
  },
];

export const INITIAL_COURIERS: CourierItem[] = [
  {
    id: 'CR-01',
    name: 'FedEx Priority Med',
    number: '(800) 555-0121',
    email: 'dispatch@fedexmed.com',
    address: '942 Logistics Hub Dr',
    city: 'Memphis',
    lastPurchaseDate: '12 Jul, 2024',
    status: 'Active',
  },
  {
    id: 'CR-02',
    name: 'DHL Express Health',
    number: '(800) 555-0154',
    email: 'medical@dhlhealth.com',
    address: '1200 Airport Cargo Rd',
    city: 'Cincinnati',
    lastPurchaseDate: '11 Jul, 2024',
    status: 'Active',
  },
  {
    id: 'CR-03',
    name: 'QuickMed Logistics',
    number: '(303) 555-0177',
    email: 'support@quickmedship.com',
    address: '455 Commerce Park',
    city: 'Denver',
    lastPurchaseDate: '10 Jul, 2024',
    status: 'Active',
  },
  {
    id: 'CR-04',
    name: 'UPS ColdChain',
    number: '(800) 555-0190',
    email: 'coldchain@upsfreight.com',
    address: '55 Glenlake Pkwy',
    city: 'Atlanta',
    lastPurchaseDate: '09 Jul, 2024',
    status: 'Active',
  },
  {
    id: 'CR-05',
    name: 'MetroLab Couriers',
    number: '(415) 555-0136',
    email: 'ops@metrolabcourier.io',
    address: '210 Bayshore Blvd',
    city: 'San Francisco',
    lastPurchaseDate: '03 Jul, 2024',
    status: 'Inactive',
  },
];

export const INITIAL_PURCHASES: PurchaseItem[] = [
  {
    id: 'PO-4091',
    productName: 'GlucoCheck Pro 50ct Strips',
    picture: 'glucose',
    client: 'Apex Medical Clinic',
    courier: 'FedEx Priority Med',
    price: 29.5,
    qty: 40,
    purchaseDate: '12 Jul, 2024',
  },
  {
    id: 'PO-4090',
    productName: 'KetoTrack Rapid Test Strips',
    picture: 'ketone',
    client: 'GreenValley Pharmacy',
    courier: 'DHL Express Health',
    price: 24.0,
    qty: 25,
    purchaseDate: '11 Jul, 2024',
  },
  {
    id: 'PO-4089',
    productName: 'UroScan 10-Param Strips',
    picture: 'urinalysis',
    client: 'Summit Diagnostics Lab',
    courier: 'QuickMed Logistics',
    price: 36.75,
    qty: 60,
    purchaseDate: '10 Jul, 2024',
  },
  {
    id: 'PO-4088',
    productName: 'AquaPure 16-in-1 Water Strips',
    picture: 'water',
    client: 'ClearWater Municipal',
    courier: 'UPS ColdChain',
    price: 18.9,
    qty: 100,
    purchaseDate: '09 Jul, 2024',
  },
  {
    id: 'PO-4087',
    productName: 'pH Balance Lab Strip Pack',
    picture: 'ph',
    client: 'WestCare Hospital',
    courier: 'FedEx Priority Med',
    price: 15.25,
    qty: 50,
    purchaseDate: '08 Jul, 2024',
  },
];

export const INITIAL_CHATBOT_MESSAGES: ChatBubbleMessage[] = [
  {
    id: 'msg-1',
    sender: 'user',
    text: 'How are top couriers and products performing?',
    time: '2 hours ago',
  },
  {
    id: 'msg-2',
    sender: 'bot',
    text: 'Test Strip leads with 400 qty / $400 across top deliveries',
    activities: [
      { label: 'Test Strip', value: '400 / $400', progress: 80 },
      { label: 'John Doe', value: '$400', progress: 72 },
    ],
  },
];

export const TOTAL_PURCHASES_BY_PERIOD: Record<
  SummaryPeriod,
  {
    headlineAmount: string;
    peakLabel: string;
    bars: { month: string; value: number }[]; // value in $ thousands (0-80)
  }
> = {
  Daily: {
    headlineAmount: '$66k',
    peakLabel: 'Oct Peak · $66k',
    bars: [
      { month: 'Feb', value: 44 },
      { month: 'Mar', value: 55 },
      { month: 'Apr', value: 57 },
      { month: 'May', value: 56 },
      { month: 'Jun', value: 61 },
      { month: 'Jul', value: 58 },
      { month: 'Aug', value: 63 },
      { month: 'Sep', value: 60 },
      { month: 'Oct', value: 66 },
    ],
  },
  Weekly: {
    headlineAmount: '$68k',
    peakLabel: 'Oct Peak · $68k',
    bars: [
      { month: 'Feb', value: 48 },
      { month: 'Mar', value: 52 },
      { month: 'Apr', value: 60 },
      { month: 'May', value: 58 },
      { month: 'Jun', value: 64 },
      { month: 'Jul', value: 61 },
      { month: 'Aug', value: 65 },
      { month: 'Sep', value: 62 },
      { month: 'Oct', value: 68 },
    ],
  },
  Monthly: {
    headlineAmount: '$74k',
    peakLabel: 'Oct Peak · $74k',
    bars: [
      { month: 'Feb', value: 50 },
      { month: 'Mar', value: 59 },
      { month: 'Apr', value: 63 },
      { month: 'May', value: 60 },
      { month: 'Jun', value: 67 },
      { month: 'Jul', value: 65 },
      { month: 'Aug', value: 70 },
      { month: 'Sep', value: 69 },
      { month: 'Oct', value: 74 },
    ],
  },
};

export const TOP_PERFORMING_COURIERS = [
  { id: 'tpc-1', name: 'John Doe', amount: '$400' },
  { id: 'tpc-2', name: 'John Doe', amount: '$400' },
];

export const TOP_PERFORMING_PRODUCTS = [
  { id: 'tpp-1', name: 'Test Strip', quantity: 400, amount: '$400', picture: 'glucose' as const },
  { id: 'tpp-2', name: 'Test Strip', quantity: 400, amount: '$400', picture: 'ketone' as const },
];

export const RECENT_PURCHASES_ROWS = [
  {
    id: '1',
    productName: 'Lorem, ipsum.',
    picture: 'glucose' as const,
    client: 'John Doe',
    courier: 'Eion Morgan',
    price: 10,
    qty: 50,
    purchaseDate: '24/1/2024',
  },
  {
    id: '2',
    productName: 'Lorem, ipsum.',
    picture: 'ketone' as const,
    client: 'John Doe',
    courier: 'Eion Morgan',
    price: 10,
    qty: 50,
    purchaseDate: '20/1/2024',
  },
];

export const SUMMARY_DATA_BY_PERIOD: Record<
  SummaryPeriod,
  {
    exercise: string;
    stand: string;
    steps: string;
    distance: string;
    bars: number[];
  }
> = {
  Daily: {
    exercise: '180/600min',
    stand: '120/600min',
    steps: '1.890',
    distance: '2.6km',
    bars: [0, 0, 0, 0, 0, 38, 62, 85, 48, 0],
  },
  Weekly: {
    exercise: '240/600min',
    stand: '160/600min',
    steps: '2.340',
    distance: '3.4km',
    bars: [0, 0, 0, 0, 0, 32, 68, 92, 46, 0],
  },
  Monthly: {
    exercise: '520/600min',
    stand: '410/600min',
    steps: '9.420',
    distance: '14.8km',
    bars: [0, 0, 28, 52, 74, 64, 88, 95, 58, 34],
  },
};
