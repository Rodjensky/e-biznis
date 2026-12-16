export type Currency = 'HTG' | 'USD';
export type Language = 'fr' | 'ht';

export interface BusinessProfile {
  id: string;
  name: string;
  legalName: string;
  slug: string;
  tagline: string;
  description: string;
  category: string;
  logo: string;
  coverImage: string;
  email: string;
  phone: string;
  whatsapp: string;
  websiteUrl: string;
  customDomain?: string;
  address: string;
  city: string;
  commune: string;
  department: string;
  openingHours: { [key: string]: string };
  socialLinks: {
    facebook?: string;
    instagram?: string;
    twitter?: string;
    linkedin?: string;
    tiktok?: string;
  };
  completionPercentage: number;
  isVerified: boolean;
  communityScore: number;
  plan: 'basic' | 'standard' | 'premium' | 'enterprise';
  billingMethod?: 'moncash' | 'natcash' | string;
  billingStatus?: string;
  moncashPhone?: string;
  natcashPhone?: string;
}

export interface BusinessLocation {
  id: string;
  name: string;
  type: 'store' | 'warehouse' | 'relay';
  address: string;
  commune: string;
  phone: string;
  managerName: string;
  isActive: boolean;
  stockCount?: number;
}

export interface ProductVariant {
  id: string;
  name: string;
  sku: string;
  price: number;
  stock: number;
  attributes: Record<string, string>;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  sku: string;
  barcode?: string;
  description: string;
  category: string;
  brand: string;
  supplierName?: string | null;
  price: number; // In USD or converted
  salePrice?: number | null;
  cost: number;
  unitsPerCase?: number | null;
  purchasePricePerCaseHTG?: number | null;
  salePricePerUnitHTG?: number | null;
  salePricePerCaseHTG?: number | null;
  lotSizeUnits?: number | null;
  lotPriceHTG?: number | null;
  stock: number;
  minStockAlert: number;
  images: string[];
  variants?: ProductVariant[];
  weight?: string;
  dimensions?: string;
  status: 'published' | 'draft' | 'archived';
  channels: ('website' | 'pos' | 'marketplace')[];
  locationStocks: Record<string, number>; // locationId -> stock
  createdAt: string;
  totalSold: number;
}

export type OrderStatus = 'pending' | 'confirmed' | 'preparing' | 'ready' | 'shipped' | 'delivered' | 'cancelled';
export type PaymentStatus = 'paid' | 'pending' | 'failed' | 'refunded';
export type PaymentMethod = 'moncash' | 'natcash' | 'cash' | 'card' | 'transfer';
export type OrderSource = 'website' | 'pos' | 'marketplace';

export interface OrderItem {
  productId: string;
  productName: string;
  sku: string;
  price: number;
  quantity: number;
  image?: string;
  variantName?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  source: OrderSource;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  paymentMethod: PaymentMethod;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  deliveryFee: number;
  discount: number;
  total: number;
  deliveryType: 'home' | 'pickup' | 'relay';
  deliveryAddress?: string;
  deliveryCommune?: string;
  driverId?: string;
  driverName?: string;
  notes?: string;
  createdAt: string;
  locationId: string;
  timeline: {
    step: string;
    timestamp: string;
    completed: boolean;
  }[];
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  commune: string;
  totalSpent: number;
  ordersCount: number;
  lastPurchaseDate: string;
  segment: 'vip' | 'frequent' | 'new' | 'inactive' | 'high-value';
  notes?: string;
  preferences?: string[];
  createdAt: string;
}

export interface StockMovement {
  id: string;
  productId: string;
  productName: string;
  type: 'in' | 'out' | 'transfer' | 'adjustment' | 'pos_sale' | 'web_sale';
  quantity: number;
  previousStock: number;
  newStock: number;
  sourceLocation: string;
  targetLocation?: string;
  reference: string;
  performedBy: string;
  timestamp: string;
  reason?: string;
}

export interface DeliveryMission {
  id: string;
  orderId: string;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  address: string;
  commune: string;
  driverId?: string;
  driverName?: string;
  driverPhone?: string;
  status: 'preparing' | 'ready' | 'assigned' | 'in_delivery' | 'delivered' | 'failed';
  deliveryFee: number;
  deliveryType: 'home' | 'relay' | 'store_pickup';
  pickupLocation: string;
  relayPointName?: string;
  estimatedDeliveryTime?: string;
  notes?: string;
  updatedAt: string;
}

export type EmployeeRole = 'owner' | 'admin' | 'manager' | 'cashier' | 'stock_manager' | 'delivery_manager' | 'accountant' | 'marketing';

export interface Employee {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: EmployeeRole;
  assignedLocationId?: string;
  status: 'active' | 'inactive' | 'pending';
  lastActive: string;
  avatar?: string;
}

export interface Permission {
  module: string;
  view: boolean;
  create: boolean;
  edit: boolean;
  delete: boolean;
}

export interface WebsitePage {
  id: string;
  title: string;
  slug: string;
  sections: WebsiteSection[];
}

export interface WebsiteSection {
  id: string;
  type: 'hero' | 'featured_products' | 'services' | 'about' | 'stats' | 'testimonials' | 'contact' | 'cta' | 'gallery' | 'faq';
  title: string;
  subtitle?: string;
  content?: string;
  buttonText?: string;
  buttonLink?: string;
  buttonColor?: string;
  buttonVisible?: boolean;
  subtitleVisible?: boolean;
  textAlign?: 'left' | 'center' | 'right';
  buttonPositionX?: number;
  buttonPositionY?: number;
  textPositionX?: number;
  textPositionY?: number;
  productIds?: string[];
  responsiveSettings?: Partial<Record<WebsiteViewport, WebsiteSectionResponsiveSettings>>;
  imageUrl?: string;
  images?: string[];
  isVisible: boolean;
  order: number;
  customSettings?: Record<string, any>;
}

export type WebsiteViewport = 'desktop' | 'tablet' | 'mobile';

export interface WebsiteSectionResponsiveSettings {
  textPositionX?: number;
  textPositionY?: number;
  buttonPositionX?: number;
  buttonPositionY?: number;
  servicesPositionX?: number;
  servicesPositionY?: number;
}

export interface WebsiteConfig {
  published: boolean;
  updatedAt?: string;
  hasUnpublishedChanges?: boolean;
  siteName: string;
  subdomain: string;
  customDomain?: string;
  theme: {
    primaryColor: string;
    accentColor: string;
    fontFamily: string;
    backgroundColor: string;
    darkMode: boolean;
    headerStyle: 'modern' | 'minimal' | 'bold';
    buttonStyle: 'rounded' | 'square' | 'pill';
  };
  header: {
    showLogo: boolean;
    showPhone: boolean;
    showCart: boolean;
    logo?: string;
    menuLinks: { label: string; url: string }[];
  };
  sections: WebsiteSection[];
  pages?: WebsitePage[];
  activePageId?: string;
  footer: {
    aboutText: string;
    showSocials: boolean;
    copyrightText: string;
    socialLinks?: {
      facebook?: string;
      instagram?: string;
      twitter?: string;
      linkedin?: string;
      tiktok?: string;
    };
  };
}

export interface AIMessage {
  id: string;
  sender: 'user' | 'assistant';
  content: string;
  timestamp: string;
  suggestedActions?: {
    label: string;
    actionType: 'navigate' | 'create_promo' | 'reorder_stock' | 'export_report';
    target?: string;
  }[];
}
