'use client';

import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import {
  BusinessProfile,
  BusinessLocation,
  Product,
  Order,
  Customer,
  StockMovement,
  DeliveryMission,
  Employee,
  WebsiteConfig,
  Currency,
  Language,
  OrderStatus,
  PaymentMethod,
  OrderItem,
  AIMessage
} from '../types';
import {
  initialBusiness,
  initialLocations,
  initialProducts,
  initialOrders,
  initialCustomers,
  initialStockMovements,
  initialDeliveries,
  initialEmployees,
  initialWebsiteConfig
} from '../data/initialData';

export type NavigationTab =
  | 'onboarding'
  | 'dashboard'
  | 'profile'
  | 'website'
  | 'products'
  | 'categories'
  | 'orders'
  | 'customers'
  | 'inventory'
  | 'pos'
  | 'employees'
  | 'deliveries'
  | 'ecommerce'
  | 'marketplace'
  | 'payments'
  | 'promotions'
  | 'marketing'
  | 'analytics'
  | 'reviews'
  | 'community-score'
  | 'reports'
  | 'multi-store'
  | 'subscription'
  | 'super-admin'
  | 'settings';

export interface RolePermissionRow {
  module: string;
  owner: string;
  admin: string;
  manager: string;
  cashier: string;
  stock: string;
  delivery: string;
  accountant: string;
  marketing: string;
}

const permissionModuleByTab: Partial<Record<NavigationTab, string>> = {
  dashboard: 'Dashboard Exécutif',
  website: 'Site Web & Marketing',
  products: 'Catalogue & Produits',
  categories: 'Catalogue & Produits',
  ecommerce: 'Catalogue & Produits',
  orders: 'Factures & Finances',
  customers: 'Clients & CRM',
  inventory: 'Stocks & Entrepôt (ERP)',
  pos: 'Point de Vente (POS)',
  employees: 'Équipe & Comptes',
  deliveries: 'Livraisons & Logistique',
  marketplace: 'Catalogue & Produits',
  payments: 'Paramètres & MonCash',
  promotions: 'Site Web & Marketing',
  marketing: 'Site Web & Marketing',
  analytics: 'Factures & Finances',
  reports: 'Factures & Finances',
  reviews: 'Site Web & Marketing',
  'community-score': 'Dashboard Exécutif',
  'multi-store': 'Stocks & Entrepôt (ERP)',
  settings: 'Paramètres & MonCash',
  profile: 'Paramètres & MonCash',
};

const normalizeModuleName = (value: string) => value
  .replace(/Ã©|Ã¨|Ãª|Ã‰/g, 'e')
  .replace(/Ã§/g, 'c')
  .replace(/Ã´/g, 'o')
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, ' ')
  .trim();

const permissionKeyByRole: Record<string, keyof RolePermissionRow> = {
  owner: 'owner',
  admin: 'admin',
  manager: 'manager',
  cashier: 'cashier',
  stock_manager: 'stock',
  delivery_manager: 'delivery',
  accountant: 'accountant',
  marketing: 'marketing',
};

export type AppMode = 'discovery' | 'products' | 'services' | 'pricing' | 'contact' | 'business' | 'super-admin';

export interface ToastMessage {
  id: string;
  type: 'success' | 'info' | 'warning' | 'error';
  title: string;
  message: string;
}

export interface POSCartItem extends OrderItem {
  maxStock: number;
}

export interface AuthUserSummary {
  id: string;
  email: string;
  name: string;
  role: string;
}

interface BusinessContextType {
  appMode: AppMode;
  setAppMode: (mode: AppMode) => void;
  activeTab: NavigationTab;
  setActiveTab: (tab: NavigationTab) => void;
  canAccessTab: (tab: NavigationTab) => boolean;
  setRolePermissions: (permissions: RolePermissionRow[]) => void;
  currency: Currency;
  setCurrency: (c: Currency) => void;
  exchangeRate: number; // 1 USD in HTG (default: 132)
  formatMoney: (amountInUSD: number) => string;
  language: Language;
  setLanguage: (l: Language) => void;
  
  // User & Business info & Locations
  currentUser: AuthUserSummary | null;
  setCurrentUser: (u: AuthUserSummary | null) => void;
  business: BusinessProfile;
  updateBusiness: (updates: Partial<BusinessProfile>) => void;
  switchBusiness: (targetBusiness: BusinessProfile) => void;
  locations: BusinessLocation[];
  activeLocationId: string;
  setActiveLocationId: (id: string) => void;
  locationFilterId: string | 'all';
  setLocationFilterId: (id: string | 'all') => void;
  addLocation: (location: Omit<BusinessLocation, 'id'>) => Promise<boolean>;
  deleteLocation: (id: string) => Promise<boolean>;
  activeLocation: BusinessLocation;
  
  // Products & Inventory
  products: Product[];
  addProduct: (p: Omit<Product, 'id' | 'createdAt' | 'totalSold'>) => Product;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  adjustStock: (productId: string, locationId: string, delta: number, reason: string) => void;
  transferStock: (productId: string, fromLocationId: string, toLocationId: string, qty: number) => void;
  stockMovements: StockMovement[];

  // Orders
  orders: Order[];
  createOrder: (orderData: Partial<Order>) => Order;
  updateOrderStatus: (orderId: string, newStatus: OrderStatus) => void;

  // POS State
  posCart: POSCartItem[];
  addToPosCart: (product: Product) => void;
  removeFromPosCart: (productId: string) => void;
  updatePosCartQuantity: (productId: string, quantity: number) => void;
  clearPosCart: () => void;
  posDiscount: number;
  setPosDiscount: (discount: number) => void;
  processPosCheckout: (method: PaymentMethod, customerName?: string, customerPhone?: string) => Promise<Order>;

  // CRM
  customers: Customer[];
  addCustomer: (c: Omit<Customer, 'id' | 'createdAt' | 'totalSpent' | 'ordersCount' | 'lastPurchaseDate'>) => void;
  updateCustomer: (id: string, updates: Partial<Customer>) => void;
  sendCustomerPromo: (customerId: string, promoTitle: string, channel: 'sms' | 'whatsapp' | 'email') => void;

  // Deliveries
  deliveries: DeliveryMission[];
  assignDeliveryDriver: (deliveryId: string, driverId: string) => void;
  updateDeliveryStatus: (deliveryId: string, status: DeliveryMission['status']) => void;

  // Employees
  employees: Employee[];
  addEmployee: (emp: Omit<Employee, 'id' | 'lastActive'>, password: string) => Promise<boolean>;
  updateEmployee: (employee: Employee, password?: string) => Promise<boolean>;
  deleteEmployee: (id: string) => Promise<boolean>;
  updateEmployeeRole: (id: string, role: Employee['role']) => void;
  toggleEmployeeStatus: (id: string) => void;

  // Website Config
  websiteConfig: WebsiteConfig;
  updateWebsiteConfig: (updates: Partial<WebsiteConfig>) => void;
  undoWebsiteChange: () => boolean;
  redoWebsiteChange: () => boolean;
  updateWebsiteSections: (sections: WebsiteConfig['sections']) => void;
  publishWebsite: () => Promise<boolean>;

  // AI Assistant
  aiMessages: AIMessage[];
  sendAIMessage: (userQuery: string) => Promise<void>;
  clearAIChat: () => void;

  // Global UI states
  selectedDepartmentFilter: string;
  setSelectedDepartmentFilter: (dept: string) => void;
  isSidebarOpen: boolean;
  setIsSidebarOpen: (v: boolean | ((prev: boolean) => boolean)) => void;
  isCommandPaletteOpen: boolean;
  setIsCommandPaletteOpen: (v: boolean) => void;
  notifications: ToastMessage[];
  addNotification: (type: ToastMessage['type'], title: string, message: string) => void;
  removeNotification: (id: string) => void;
  isOnboarded: boolean;
  completeOnboarding: () => void;
}

const BusinessContext = createContext<BusinessContextType | undefined>(undefined);
const ACTIVE_BUSINESS_STORAGE_KEY = 'ebiznis-active-business-id';
const websiteConfigBackupKey = (businessId: string) => `ebiznis-website-config:${businessId}`;

function readWebsiteConfigBackup(businessId: string): { config: WebsiteConfig; savedAt: number } | null {
  try {
    const raw = window.localStorage.getItem(websiteConfigBackupKey(businessId));
    if (!raw) return null;
    const backup = JSON.parse(raw);
    if (!backup?.config?.siteName || !backup.config.theme || !Array.isArray(backup.config.sections)) return null;
    return { config: backup.config as WebsiteConfig, savedAt: Number(backup.savedAt) || 0 };
  } catch {
    return null;
  }
}

function writeWebsiteConfigBackup(config: WebsiteConfig, businessId: string) {
  try {
    window.localStorage.setItem(websiteConfigBackupKey(businessId), JSON.stringify({ config, savedAt: Date.now() }));
  } catch {}
}

export const BusinessProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [appMode, setAppMode] = useState<AppMode>('discovery');
  const [activeTab, setActiveTab] = useState<NavigationTab>('website');
  const [currency, setCurrency] = useState<Currency>('USD');
  const exchangeRate = 135.0; // 1 USD = 135.00 HTG
  const [language, setLanguage] = useState<Language>('fr');

  const [currentUser, setCurrentUser] = useState<AuthUserSummary | null>(null);
  const [business, setBusiness] = useState<BusinessProfile>(initialBusiness);
  const [rolePermissions, setRolePermissions] = useState<RolePermissionRow[]>([]);
  const [locations, setLocations] = useState<BusinessLocation[]>(initialLocations);
  const [activeLocationId, setActiveLocationId] = useState<string>('loc_petionville');
  const [locationFilterId, setLocationFilterId] = useState<string | 'all'>('all');
  
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [stockMovements, setStockMovements] = useState<StockMovement[]>(initialStockMovements);
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [customers, setCustomers] = useState<Customer[]>(initialCustomers);
  const [deliveries, setDeliveries] = useState<DeliveryMission[]>(initialDeliveries);
  const [employees, setEmployees] = useState<Employee[]>(initialEmployees);
  const [websiteConfig, setWebsiteConfig] = useState<WebsiteConfig>(initialWebsiteConfig);
  const websiteConfigRef = useRef<WebsiteConfig>(initialWebsiteConfig);
  const websiteSaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pendingWebsiteSaveRef = useRef<{ config: WebsiteConfig; businessId: string } | null>(null);
  const websiteConfigRevisionRef = useRef(0);
  const websiteSaveFailureNotifiedRef = useRef(false);
  const websiteUndoStackRef = useRef<WebsiteConfig[]>([]);
  const websiteRedoStackRef = useRef<WebsiteConfig[]>([]);
  const websiteUndoGroupTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const activeBusinessIdRef = useRef(initialBusiness.id);
  const businessSelectionRevisionRef = useRef(0);

  const [posCart, setPosCart] = useState<POSCartItem[]>([]);
  const [posDiscount, setPosDiscount] = useState<number>(0);

  const [selectedDepartmentFilter, setSelectedDepartmentFilter] = useState<string>('all');
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(true);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState<boolean>(false);
  const [notifications, setNotifications] = useState<ToastMessage[]>([]);
  const [isOnboarded, setIsOnboarded] = useState<boolean>(true);

  const [aiMessages, setAiMessages] = useState<AIMessage[]>([
    {
      id: 'msg_welcome',
      sender: 'assistant',
      content: `Bonjour ! Je suis **e-biznis AI**, votre copilote intelligent connecté à votre activité commerciale.
      
J’analyse vos stocks, commandes et flux de trésorerie en direct. Que souhaitez-vous savoir aujourd'hui ?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      suggestedActions: [
        { label: '📊 Quels sont mes produits les plus demandés ?', actionType: 'navigate', target: 'analytics' },
        { label: '⚠️ Quels produits dois-je réapprovisionner ?', actionType: 'navigate', target: 'inventory' },
        { label: '🎯 Proposer une promo MonCash de réactivation', actionType: 'create_promo' },
      ],
    },
  ]);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`/api/role-permissions?businessId=${encodeURIComponent(business.id)}`, { signal: controller.signal })
      .then((response) => response.ok ? response.json() : null)
      .then((saved) => setRolePermissions(Array.isArray(saved) ? saved as RolePermissionRow[] : []))
      .catch(() => {});
    return () => controller.abort();
  }, [business.id]);

  const canAccessTab = (tab: NavigationTab) => {
    const role = currentUser?.role?.toLowerCase();
    if (!role || role === 'owner') return true;
    const roleKey = permissionKeyByRole[role];
    const moduleName = permissionModuleByTab[tab];
    if (!roleKey || !moduleName) return true;
    const permission = rolePermissions.find((row) => normalizeModuleName(row.module) === normalizeModuleName(moduleName));
    if (!permission) return true;
    const access = permission[roleKey];
    if (typeof access === 'boolean') return access;
    return access !== 'Non' && access !== 'Aucun';
  };

  // Active Location helper
  const activeLocation = locations.find((l) => l.id === activeLocationId) || locations[0];

  const addLocation = async (location: Omit<BusinessLocation, 'id'>) => {
    const response = await fetch('/api/locations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...location, businessId: business.id }),
    });
    const saved = await response.json();
    if (!response.ok) {
      addNotification('error', 'Succursale non ajoutée', saved.error || 'Une erreur est survenue.');
      return false;
    }
    setLocations((prev) => [...prev, saved]);
    addNotification('success', 'Succursale ajoutée', `${saved.name} a été ajoutée.`);
    return true;
  };

  const deleteLocation = async (id: string) => {
    const response = await fetch(`/api/locations/${id}?businessId=${encodeURIComponent(business.id)}`, { method: 'DELETE' });
    if (!response.ok) {
      addNotification('error', 'Suppression impossible', 'Cette succursale n’a pas pu être supprimée.');
      return false;
    }
    setLocations((prev) => {
      const next = prev.filter((location) => location.id !== id);
      if (activeLocationId === id && next[0]) setActiveLocationId(next[0].id);
      if (locationFilterId === id) setLocationFilterId('all');
      return next;
    });
    addNotification('success', 'Succursale supprimée', 'La succursale a été supprimée.');
    return true;
  };

  // Helper formatting
  const formatMoney = (amountInUSD: number): string => {
    if (currency === 'HTG') {
      const htg = Math.round(amountInUSD * exchangeRate);
      return `${htg.toLocaleString('fr-HT')} HTG`;
    }
    return `$${amountInUSD.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  // Notification helper
  const addNotification = (type: ToastMessage['type'], title: string, message: string) => {
    const id = 'notif_' + Math.random().toString(36).substr(2, 9);
    setNotifications((prev) => [...prev, { id, type, title, message }]);
    setTimeout(() => {
      removeNotification(id);
    }, 5000);
  };

  const removeNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const createDefaultWebsiteConfig = (targetBusiness: BusinessProfile): WebsiteConfig => ({
    ...initialWebsiteConfig,
    published: false,
    siteName: targetBusiness.name,
    subdomain: targetBusiness.slug || initialWebsiteConfig.subdomain,
    header: { ...initialWebsiteConfig.header, logo: targetBusiness.logo || undefined },
  });

  // Tenant-scoped data hydration from Supabase APIs
  const hydrateBusinessWorkspace = async (
    targetBusiness: BusinessProfile,
    selectionRevision = businessSelectionRevisionRef.current
  ) => {
    const bizId = targetBusiness.id;
    const enc = encodeURIComponent(bizId);
    const websiteRevisionAtStart = websiteConfigRevisionRef.current;

    try {
      const [locRes, prodRes, ordRes, custRes, empRes, delRes, movRes, webRes] = await Promise.all([
        fetch(`/api/locations?businessId=${enc}`).then((r) => (r.ok ? r.json() : [])),
        fetch(`/api/products?businessId=${enc}`).then((r) => (r.ok ? r.json() : [])),
        fetch(`/api/orders?businessId=${enc}`).then((r) => (r.ok ? r.json() : [])),
        fetch(`/api/customers?businessId=${enc}`).then((r) => (r.ok ? r.json() : [])),
        fetch(`/api/employees?businessId=${enc}`).then((r) => (r.ok ? r.json() : [])),
        fetch(`/api/deliveries?businessId=${enc}`).then((r) => (r.ok ? r.json() : [])),
        fetch(`/api/stock-movements?businessId=${enc}`).then((r) => (r.ok ? r.json() : [])),
        fetch(`/api/website-config?businessId=${enc}`).then((r) => (r.ok ? r.json() : null)),
      ]);

      if (
        selectionRevision !== businessSelectionRevisionRef.current ||
        activeBusinessIdRef.current !== bizId
      ) {
        return;
      }

      const fallbackLocation: BusinessLocation = {
        id: `loc_${bizId}`,
        name: `Boutique Principale — ${targetBusiness.commune || 'Pétion-Ville'}`,
        type: 'store',
        address: targetBusiness.address || `${targetBusiness.commune || 'Pétion-Ville'}, Haïti`,
        commune: targetBusiness.commune || 'Pétion-Ville',
        phone: targetBusiness.phone || '+509 3800-0000',
        managerName: targetBusiness.name,
        isActive: true,
        stockCount: 0,
      };

      const nextLocations = Array.isArray(locRes) && locRes.length > 0 ? locRes : [fallbackLocation];
      setLocations(nextLocations);
      setActiveLocationId(nextLocations[0].id);

      setProducts(Array.isArray(prodRes) ? prodRes : []);
      setOrders(Array.isArray(ordRes) ? ordRes : []);
      setCustomers(Array.isArray(custRes) ? custRes : []);
      setEmployees(
        Array.isArray(empRes) && empRes.length > 0
          ? empRes
          : [
              {
                id: `emp_${bizId}`,
                name: targetBusiness.name,
                email: targetBusiness.email,
                phone: targetBusiness.phone,
                role: 'owner',
                assignedLocationId: nextLocations[0].id,
                status: 'active',
                lastActive: 'En ligne maintenant',
                avatar: targetBusiness.logo || undefined,
              },
            ]
      );
      setDeliveries(Array.isArray(delRes) ? delRes : []);
      setStockMovements(Array.isArray(movRes) ? movRes : []);
      if (websiteConfigRevisionRef.current === websiteRevisionAtStart) {
        const serverConfig = webRes?.siteName ? webRes as WebsiteConfig : null;
        const localBackup = readWebsiteConfigBackup(bizId);
        const serverSavedAt = serverConfig?.updatedAt ? new Date(serverConfig.updatedAt).getTime() : 0;
        const restoreLocalBackup = Boolean(localBackup && (!serverConfig || localBackup.savedAt > serverSavedAt));
        const loadedWebsiteConfig = restoreLocalBackup
          ? localBackup!.config
          : serverConfig || createDefaultWebsiteConfig(targetBusiness);
        websiteConfigRef.current = loadedWebsiteConfig;
        setWebsiteConfig(loadedWebsiteConfig);
        if (restoreLocalBackup) scheduleWebsiteConfigSave(loadedWebsiteConfig, bizId);
        else if (serverConfig && localBackup) window.localStorage.removeItem(websiteConfigBackupKey(bizId));
      }

      setAiMessages([
        {
          id: 'msg_welcome_' + bizId,
          sender: 'assistant',
          content: `Bonjour **${targetBusiness.name}** ! Je suis **e-biznis AI**, votre copilote intelligent connecté à votre espace.\n\nJ’analyse vos stocks, commandes et performances en direct. Que souhaitez-vous savoir aujourd'hui ?`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          suggestedActions: [
            { label: '📊 Quels sont mes produits les plus demandés ?', actionType: 'navigate', target: 'analytics' },
            { label: '⚠️ Quels produits dois-je réapprovisionner ?', actionType: 'navigate', target: 'inventory' },
            { label: '🎯 Proposer une promo MonCash de réactivation', actionType: 'create_promo' },
          ],
        },
      ]);
    } catch (e) {
      console.error('Failed to hydrate tenant workspace from Supabase:', e);
    }
  };

  // Initial data hydration from Supabase API
  useEffect(() => {
    async function loadData() {
      const selectionRevision = businessSelectionRevisionRef.current;
      try {
        let savedBusinessId: string | null = null;
        try {
          savedBusinessId = window.localStorage.getItem(ACTIVE_BUSINESS_STORAGE_KEY);
        } catch {}
        const businessUrl = savedBusinessId
          ? `/api/business?businessId=${encodeURIComponent(savedBusinessId)}`
          : '/api/business';
        let bizRes = await fetch(businessUrl).then((r) => (r.ok ? r.json() : null));
        if (!bizRes?.id && savedBusinessId) {
          bizRes = await fetch('/api/business').then((r) => (r.ok ? r.json() : null));
        }
        if (selectionRevision !== businessSelectionRevisionRef.current) return;
        if (bizRes && bizRes.id) {
          activeBusinessIdRef.current = bizRes.id;
          try {
            window.localStorage.setItem(ACTIVE_BUSINESS_STORAGE_KEY, bizRes.id);
          } catch {}
          setBusiness(bizRes);
          const defaultConfig = createDefaultWebsiteConfig(bizRes);
          websiteConfigRef.current = defaultConfig;
          setWebsiteConfig(defaultConfig);
          await hydrateBusinessWorkspace(bizRes, selectionRevision);
        }
      } catch (e) {
        console.error('Failed to hydrate initial business from Supabase:', e);
      }
    }
    loadData();
  }, []);

  const flushPendingWebsiteSave = (keepalive = false) => {
    const pendingSave = pendingWebsiteSaveRef.current;
    if (!pendingSave) return;
    if (websiteSaveTimer.current) clearTimeout(websiteSaveTimer.current);
    pendingWebsiteSaveRef.current = null;
    void fetch('/api/website-config', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...pendingSave.config, businessId: pendingSave.businessId }),
      keepalive,
    }).catch((error) => console.error('Failed to flush pending website changes:', error));
  };

  const updateBusiness = (updates: Partial<BusinessProfile>) => {
    setBusiness((prev) => {
      const next = { ...prev, ...updates };
      fetch('/api/business', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(next),
        keepalive: true,
      }).catch((err) => console.error('Error saving business to DB:', err));
      return next;
    });
    addNotification('success', 'Profil Mis à Jour', 'Les informations de l’entreprise ont été enregistrées.');
  };

  const switchBusiness = (targetBusiness: BusinessProfile) => {
    flushPendingWebsiteSave(true);
    websiteUndoStackRef.current = [];
    websiteRedoStackRef.current = [];
    if (websiteUndoGroupTimerRef.current) clearTimeout(websiteUndoGroupTimerRef.current);
    websiteUndoGroupTimerRef.current = null;
    const selectionRevision = ++businessSelectionRevisionRef.current;
    activeBusinessIdRef.current = targetBusiness.id;
    websiteConfigRevisionRef.current += 1;
    try {
      window.localStorage.setItem(ACTIVE_BUSINESS_STORAGE_KEY, targetBusiness.id);
    } catch {}
    setBusiness(targetBusiness);
    setLocationFilterId('all');
    const defaultConfig = createDefaultWebsiteConfig(targetBusiness);
    websiteConfigRef.current = defaultConfig;
    setWebsiteConfig(defaultConfig);
    setPosCart([]);
    setPosDiscount(0);
    setActiveTab('website');
    hydrateBusinessWorkspace(targetBusiness, selectionRevision);
    addNotification('info', 'Entreprise Sélectionnée', `Vous gérez maintenant ${targetBusiness.name}.`);
  };

  const addProduct = (p: Omit<Product, 'id' | 'createdAt' | 'totalSold'>): Product => {
    const newId = 'prod_' + Math.random().toString(36).substr(2, 8);
    const newProduct: Product = {
      ...p,
      locationStocks: Object.keys(p.locationStocks || {}).length > 0
        ? p.locationStocks
        : { [activeLocationId]: p.stock },
      id: newId,
      createdAt: new Date().toISOString().split('T')[0],
      totalSold: 0,
    };
    setProducts((prev) => [newProduct, ...prev]);

    // Persist to Supabase scoped to active business
    fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...newProduct, businessId: business.id }),
    }).catch((err) => console.error('Error saving product to DB:', err));

    // Record stock movement
    const newMovement: StockMovement = {
      id: 'mov_' + Math.random().toString(36).substr(2, 8),
      productId: newId,
      productName: newProduct.name,
      type: 'in',
      quantity: newProduct.stock,
      previousStock: 0,
      newStock: newProduct.stock,
      sourceLocation: activeLocation?.name || 'Boutique Principale',
      reference: newProduct.sku,
      performedBy: currentUser?.name || business.name,
      timestamp: new Date().toISOString(),
      reason: 'Création initiale du produit',
    };
    setStockMovements((prev) => [newMovement, ...prev]);
    fetch('/api/stock-movements', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...newMovement, businessId: business.id }),
    }).catch(() => {});
    addNotification('success', 'Produit créé', `Le produit "${newProduct.name}" est maintenant en ligne.`);
    return newProduct;
  };

  const updateProduct = (id: string, updates: Partial<Product>) => {
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...updates } : p)));
    fetch(`/api/products/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates),
    }).catch((err) => console.error('Error updating product in DB:', err));
    addNotification('info', 'Produit modifié', 'Les modifications ont été synchronisées.');
  };

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    fetch(`/api/products/${id}`, {
      method: 'DELETE',
    }).catch((err) => console.error('Error deleting product in DB:', err));
    addNotification('warning', 'Produit supprimé', 'Le produit a été retiré du catalogue.');
  };

  const adjustStock = (productId: string, locationId: string, delta: number, reason: string) => {
    const product = products.find((p) => p.id === productId);
    if (!product) return;

    const loc = locations.find((l) => l.id === locationId);
    const locName = loc ? loc.name : 'Emplacement';
    const oldLocStock = product.locationStocks[locationId] || 0;
    const newLocStock = Math.max(0, oldLocStock + delta);
    const oldTotal = product.stock;
    const newTotal = Math.max(0, oldTotal + delta);

    const updatedLocationStocks = {
      ...product.locationStocks,
      [locationId]: newLocStock,
    };

    setProducts((prev) =>
      prev.map((p) => {
        if (p.id !== productId) return p;
        return {
          ...p,
          stock: newTotal,
          locationStocks: updatedLocationStocks,
        };
      })
    );

    fetch(`/api/products/${productId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ stock: newTotal, locationStocks: updatedLocationStocks }),
    }).catch(() => {});

    const movement: StockMovement = {
      id: 'mov_' + Math.random().toString(36).substr(2, 8),
      productId,
      productName: product.name,
      type: 'adjustment',
      quantity: delta,
      previousStock: oldTotal,
      newStock: newTotal,
      sourceLocation: locName,
      reference: `ADJ-${new Date().getFullYear()}`,
      performedBy: currentUser?.name || business.name,
      timestamp: new Date().toISOString(),
      reason,
    };
    setStockMovements((prev) => [movement, ...prev]);
    fetch('/api/stock-movements', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...movement, businessId: business.id }),
    }).catch(() => {});
    addNotification('success', 'Stock ajusté', `Nouveau stock pour ${product.name}: ${newTotal} unités.`);
  };

  const transferStock = (productId: string, fromLocationId: string, toLocationId: string, qty: number) => {
    const product = products.find((p) => p.id === productId);
    if (!product) return;

    const fromLoc = locations.find((l) => l.id === fromLocationId);
    const toLoc = locations.find((l) => l.id === toLocationId);
    const fromStock = product.locationStocks[fromLocationId] || 0;
    const toStock = product.locationStocks[toLocationId] || 0;

    if (fromStock < qty) {
      addNotification('error', 'Transfert impossible', `Stock insuffisant à l'emplacement source (${fromStock} disponible).`);
      return;
    }

    const updatedLocationStocks = {
      ...product.locationStocks,
      [fromLocationId]: fromStock - qty,
      [toLocationId]: toStock + qty,
    };

    setProducts((prev) =>
      prev.map((p) => {
        if (p.id !== productId) return p;
        return {
          ...p,
          locationStocks: updatedLocationStocks,
        };
      })
    );

    fetch(`/api/products/${productId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ locationStocks: updatedLocationStocks }),
    }).catch(() => {});

    const movement: StockMovement = {
      id: 'mov_' + Math.random().toString(36).substr(2, 8),
      productId,
      productName: product.name,
      type: 'transfer',
      quantity: qty,
      previousStock: product.stock,
      newStock: product.stock,
      sourceLocation: fromLoc?.name || fromLocationId,
      targetLocation: toLoc?.name || toLocationId,
      reference: `TRF-${Math.floor(1000 + Math.random() * 9000)}`,
      performedBy: currentUser?.name || business.name,
      timestamp: new Date().toISOString(),
      reason: `Transfert inter-succursales (${qty} unités)`,
    };
    setStockMovements((prev) => [movement, ...prev]);
    fetch('/api/stock-movements', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...movement, businessId: business.id }),
    }).catch(() => {});
    addNotification('success', 'Transfert complété', `${qty}x ${product.name} transférés vers ${toLoc?.name}.`);
  };

  // Orders
  const createOrder = (orderData: Partial<Order>): Order => {
    const orderNumber = `RK-${Math.floor(1025 + Math.random() * 500)}`;
    const newOrder: Order = {
      id: 'ord_' + Math.random().toString(36).substr(2, 8),
      orderNumber,
      customerName: orderData.customerName || 'Client Comptoir',
      customerPhone: orderData.customerPhone || '+509 3000-0000',
      customerEmail: orderData.customerEmail,
      source: orderData.source || 'pos',
      status: orderData.status || 'confirmed',
      paymentStatus: orderData.paymentStatus || 'paid',
      paymentMethod: orderData.paymentMethod || 'cash',
      items: orderData.items || [],
      subtotal: orderData.subtotal || 0,
      tax: orderData.tax || 0,
      deliveryFee: orderData.deliveryFee || 0,
      discount: orderData.discount || 0,
      total: orderData.total || 0,
      deliveryType: orderData.deliveryType || 'pickup',
      deliveryAddress: orderData.deliveryAddress,
      deliveryCommune: orderData.deliveryCommune,
      createdAt: new Date().toISOString(),
      locationId: orderData.locationId || activeLocationId,
      notes: orderData.notes,
      timeline: [
        { step: 'Commande initialisée', timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), completed: true },
        { step: `Paiement ${orderData.paymentMethod?.toUpperCase()} validé`, timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), completed: true },
        { step: 'Validation et emballage', timestamp: 'En cours', completed: false },
        { step: 'Livraison / Retrait', timestamp: 'En attente', completed: false },
      ],
    };

    setOrders((prev) => [newOrder, ...prev]);

    // Persist order to Supabase API
    fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...newOrder,
        businessId: business.id,
        pickupLocation: activeLocation?.name || business.name,
      }),
    }).catch((err) => console.error('Error saving order to DB:', err));

    // Decrement inventory for items sold
    newOrder.items.forEach((item) => {
      const prod = products.find((p) => p.id === item.productId);
      if (prod) {
        const nextLocationStocks = { ...prod.locationStocks };
        if (newOrder.source === 'pos' && locationFilterId === 'all') {
          let remaining = item.quantity;
          const stockLocations = [
            newOrder.locationId,
            ...Object.keys(nextLocationStocks).filter((locationId) => locationId !== newOrder.locationId),
          ];
          for (const locationId of stockLocations) {
            if (remaining <= 0) break;
            const available = nextLocationStocks[locationId] || 0;
            const deducted = Math.min(available, remaining);
            nextLocationStocks[locationId] = available - deducted;
            remaining -= deducted;
          }
        } else {
          const curLocStock = nextLocationStocks[newOrder.locationId] || 0;
          nextLocationStocks[newOrder.locationId] = Math.max(0, curLocStock - item.quantity);
        }
        const newTotal = Math.max(0, prod.stock - item.quantity);

        setProducts((prev) =>
          prev.map((p) =>
            p.id === item.productId
              ? {
                  ...p,
                  stock: newTotal,
                  totalSold: p.totalSold + item.quantity,
                  locationStocks: nextLocationStocks,
                }
              : p
          )
        );

        // Movement record
        const mov: StockMovement = {
          id: 'mov_' + Math.random().toString(36).substr(2, 8),
          productId: item.productId,
          productName: item.productName,
          type: newOrder.source === 'pos' ? 'pos_sale' : 'web_sale',
          quantity: -item.quantity,
          previousStock: prod.stock,
          newStock: newTotal,
          sourceLocation: newOrder.source === 'pos' && locationFilterId === 'all'
            ? 'Toutes les succursales'
            : activeLocation.name,
          reference: newOrder.orderNumber,
          performedBy: 'Vente ' + newOrder.source.toUpperCase(),
          timestamp: new Date().toISOString(),
        };
        setStockMovements((prev) => [mov, ...prev]);
      }
    });

    // If order needs delivery, create mission
    if (newOrder.deliveryType === 'home') {
      const newDel: DeliveryMission = {
        id: 'del_' + Math.random().toString(36).substr(2, 8),
        orderId: newOrder.id,
        orderNumber: newOrder.orderNumber,
        customerName: newOrder.customerName,
        customerPhone: newOrder.customerPhone,
        address: newOrder.deliveryAddress || 'Adresse client',
        commune: newOrder.deliveryCommune || 'Pétion-Ville',
        status: 'preparing',
        deliveryFee: newOrder.deliveryFee,
        deliveryType: 'home',
        pickupLocation: activeLocation.name,
        estimatedDeliveryTime: '45 mins',
        updatedAt: new Date().toISOString(),
      };
      setDeliveries((prev) => [newDel, ...prev]);
    }

    // Update or create customer
    const existingCust = customers.find(
      (c) => c.phone === newOrder.customerPhone || (c.email && c.email === newOrder.customerEmail)
    );
    if (existingCust) {
      setCustomers((prev) =>
        prev.map((c) =>
          c.id === existingCust.id
            ? {
                ...c,
                totalSpent: c.totalSpent + newOrder.total,
                ordersCount: c.ordersCount + 1,
                lastPurchaseDate: new Date().toISOString().split('T')[0],
                segment: c.totalSpent + newOrder.total > 3000 ? 'vip' : 'frequent',
              }
            : c
        )
      );
    } else if (newOrder.customerName && newOrder.customerName !== 'Client Comptoir') {
      const newCust: Customer = {
        id: 'cust_' + Math.random().toString(36).substr(2, 8),
        name: newOrder.customerName,
        phone: newOrder.customerPhone,
        email: newOrder.customerEmail || '',
        address: newOrder.deliveryAddress || 'Port-au-Prince',
        commune: newOrder.deliveryCommune || 'Pétion-Ville',
        totalSpent: newOrder.total,
        ordersCount: 1,
        lastPurchaseDate: new Date().toISOString().split('T')[0],
        segment: 'new',
        createdAt: new Date().toISOString().split('T')[0],
      };
      setCustomers((prev) => [newCust, ...prev]);
    }

    addNotification('success', 'Commande créée', `Commande #${newOrder.orderNumber} enregistrée (${formatMoney(newOrder.total)}).`);
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, newStatus: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== orderId) return o;
        const updatedTimeline = [
          ...o.timeline,
          {
            step: `Statut passé à: ${newStatus.toUpperCase()}`,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            completed: true,
          },
        ];
        fetch(`/api/orders/${orderId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ status: newStatus, timeline: updatedTimeline }),
        }).catch((err) => console.error('Error updating order in DB:', err));

        return {
          ...o,
          status: newStatus,
          timeline: updatedTimeline,
        };
      })
    );
    addNotification('info', 'Statut de commande mis à jour', `La commande est maintenant ${newStatus}.`);
  };

  // POS
  const addToPosCart = (product: Product) => {
    const stockInScope = locationFilterId === 'all'
      ? Object.keys(product.locationStocks || {}).length > 0
        ? Object.values(product.locationStocks || {}).reduce((sum, stock) => sum + stock, 0)
        : product.stock
      : product.locationStocks?.[activeLocationId] ?? 0;
    if (stockInScope <= 0) {
      addNotification('warning', 'Stock épuisé', `Aucun exemplaire de ${product.name} disponible à ${activeLocation.name}.`);
      return;
    }

    setPosCart((prev) => {
      const existing = prev.find((item) => item.productId === product.id);
      if (existing) {
        if (existing.quantity >= stockInScope) {
          addNotification('warning', 'Limite de stock atteinte', `Seulement ${stockInScope} unités en stock dans cette vue.`);
          return prev;
        }
        return prev.map((item) =>
          item.productId === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          productId: product.id,
          productName: product.name,
          sku: product.sku,
          price: product.salePrice || product.price,
          quantity: 1,
          image: product.images[0],
          maxStock: stockInScope,
        },
      ];
    });
  };

  const removeFromPosCart = (productId: string) => {
    setPosCart((prev) => prev.filter((i) => i.productId !== productId));
  };

  const updatePosCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromPosCart(productId);
      return;
    }
    setPosCart((prev) =>
      prev.map((i) => {
        if (i.productId === productId) {
          const clamped = Math.min(quantity, i.maxStock);
          return { ...i, quantity: clamped };
        }
        return i;
      })
    );
  };

  const clearPosCart = () => {
    setPosCart([]);
    setPosDiscount(0);
  };

  const processPosCheckout = async (
    method: PaymentMethod,
    customerName = 'Client Caisse',
    customerPhone = '+509 3000-0000'
  ): Promise<Order> => {
    const subtotal = posCart.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const total = Math.max(0, subtotal - posDiscount);

    const newOrder = createOrder({
      customerName,
      customerPhone,
      source: 'pos',
      status: 'delivered',
      paymentStatus: 'paid',
      paymentMethod: method,
      items: posCart.map(({ maxStock, ...rest }) => rest),
      subtotal,
      discount: posDiscount,
      total,
      deliveryType: 'pickup',
      locationId: activeLocationId,
    });

    clearPosCart();
    return newOrder;
  };

  // CRM
  const addCustomer = (c: Omit<Customer, 'id' | 'createdAt' | 'totalSpent' | 'ordersCount' | 'lastPurchaseDate'>) => {
    const newCust: Customer = {
      ...c,
      id: 'cust_' + Math.random().toString(36).substr(2, 8),
      totalSpent: 0,
      ordersCount: 0,
      lastPurchaseDate: 'Aucun achat',
      createdAt: new Date().toISOString().split('T')[0],
    };
    setCustomers((prev) => [newCust, ...prev]);
    fetch('/api/customers', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...newCust, businessId: business.id }),
    }).catch((err) => console.error('Error saving customer to DB:', err));
    addNotification('success', 'Client ajouté', `La fiche de ${c.name} est enregistrée.`);
  };

  const updateCustomer = (id: string, updates: Partial<Customer>) => {
    setCustomers((prev) => prev.map((c) => (c.id === id ? { ...c, ...updates } : c)));
    fetch(`/api/customers/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates),
    }).catch((err) => console.error('Error updating customer in DB:', err));
    addNotification('info', 'Fiche client mise à jour', 'Informations sauvegardées.');
  };

  const sendCustomerPromo = (customerId: string, promoTitle: string, channel: 'sms' | 'whatsapp' | 'email') => {
    const cust = customers.find((c) => c.id === customerId);
    if (!cust) return;
    addNotification('success', `Promotion envoyée (${channel.toUpperCase()})`, `Offre "${promoTitle}" transmise à ${cust.name} (${cust.phone}).`);
  };

  // Deliveries
  const assignDeliveryDriver = (deliveryId: string, driverId: string) => {
    const emp = employees.find((e) => e.id === driverId);
    const driverName = emp?.name || 'Coursier Assigné';
    const driverPhone = emp?.phone || '+509 3800-0000';
    setDeliveries((prev) =>
      prev.map((d) =>
        d.id === deliveryId
          ? {
              ...d,
              driverId,
              driverName,
              driverPhone,
              status: 'assigned',
              updatedAt: new Date().toISOString(),
            }
          : d
      )
    );
    fetch('/api/deliveries', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: deliveryId, driverId, driverName, driverPhone, status: 'assigned' }),
    }).catch(() => {});
    addNotification('success', 'Livreur assigné', `Mission attribuée à ${emp?.name}.`);
  };

  const updateDeliveryStatus = (deliveryId: string, status: DeliveryMission['status']) => {
    setDeliveries((prev) =>
      prev.map((d) => (d.id === deliveryId ? { ...d, status, updatedAt: new Date().toISOString() } : d))
    );
    fetch('/api/deliveries', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: deliveryId, status }),
    }).catch(() => {});
    addNotification('info', 'Livraison mise à jour', `Nouveau statut : ${status}`);
  };

  // Employees
  const addEmployee = async (emp: Omit<Employee, 'id' | 'lastActive'>, password: string): Promise<boolean> => {
    const newEmp: Employee = {
      ...emp,
      id: 'emp_' + Math.random().toString(36).substr(2, 8),
      lastActive: 'Jamais connecté',
    };
    try {
      const response = await fetch('/api/employees', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...newEmp, password, businessId: business.id }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'La création du compte a échoué.');
      setEmployees((prev) => [...prev, result as Employee]);
      addNotification('success', 'Compte créé', `Le compte de ${emp.name} peut maintenant se connecter avec ${emp.email}.`);
      return true;
    } catch (error) {
      addNotification('error', 'Création impossible', error instanceof Error ? error.message : 'Une erreur est survenue.');
      return false;
    }
  };

  const updateEmployeeRole = (id: string, role: Employee['role']) => {
    setEmployees((prev) => prev.map((e) => (e.id === id ? { ...e, role } : e)));
    fetch('/api/employees', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, role }),
    }).catch(() => {});
    addNotification('info', 'Rôle mis à jour', 'Les permissions de l’employé ont été modifiées.');
  };

  const updateEmployee = async (employee: Employee, password?: string): Promise<boolean> => {
    try {
      const response = await fetch('/api/employees', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...employee, password, businessId: business.id }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'La modification du compte a échoué.');
      setEmployees((prev) => prev.map((item) => item.id === employee.id ? result as Employee : item));
      addNotification('success', 'Compte modifié', `Les informations de ${employee.name} ont été mises à jour.`);
      return true;
    } catch (error) {
      addNotification('error', 'Modification impossible', error instanceof Error ? error.message : 'Une erreur est survenue.');
      return false;
    }
  };

  const deleteEmployee = async (id: string): Promise<boolean> => {
    try {
      const response = await fetch('/api/employees', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, businessId: business.id }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'La suppression du compte a échoué.');
      setEmployees((prev) => prev.filter((employee) => employee.id !== id));
      addNotification('success', 'Compte supprimé', 'Le collaborateur et son compte de connexion ont été supprimés.');
      return true;
    } catch (error) {
      addNotification('error', 'Suppression impossible', error instanceof Error ? error.message : 'Une erreur est survenue.');
      return false;
    }
  };

  const toggleEmployeeStatus = (id: string) => {
    setEmployees((prev) =>
      prev.map((e) => {
        if (e.id !== id) return e;
        const nextStatus = e.status === 'active' ? 'inactive' : 'active';
        fetch('/api/employees', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id, status: nextStatus }),
        }).catch(() => {});
        return { ...e, status: nextStatus };
      })
    );
  };

  // Website Config
  const scheduleWebsiteConfigSave = (next: WebsiteConfig, businessId: string) => {
    writeWebsiteConfigBackup(next, businessId);
    pendingWebsiteSaveRef.current = { config: next, businessId };
    if (websiteSaveTimer.current) clearTimeout(websiteSaveTimer.current);
    websiteSaveTimer.current = setTimeout(async () => {
      const pendingSave = pendingWebsiteSaveRef.current;
      if (!pendingSave) return;
      pendingWebsiteSaveRef.current = null;
      try {
        const response = await fetch('/api/website-config', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...pendingSave.config, businessId: pendingSave.businessId }),
        });
        if (!response.ok) {
          const result = await response.json().catch(() => ({}));
          if (!websiteSaveFailureNotifiedRef.current) {
            websiteSaveFailureNotifiedRef.current = true;
            addNotification('error', 'Enregistrement impossible', result.detail || result.error || 'Réessayez dans quelques instants.');
          }
        } else {
          websiteSaveFailureNotifiedRef.current = false;
          if (pendingSave.businessId === activeBusinessIdRef.current && JSON.stringify(websiteConfigRef.current) === JSON.stringify(pendingSave.config)) {
            try { window.localStorage.removeItem(websiteConfigBackupKey(pendingSave.businessId)); } catch {}
          }
        }
      } catch {
        if (!websiteSaveFailureNotifiedRef.current) {
          websiteSaveFailureNotifiedRef.current = true;
          addNotification('error', 'Enregistrement impossible', 'Serveur inaccessible. Les modifications sont conservées dans cette session et seront réessayées après une nouvelle modification.');
        }
      }    }, 500);
  };

  useEffect(() => {
    const flushOnPageHide = () => flushPendingWebsiteSave(true);
    window.addEventListener('pagehide', flushOnPageHide);
    return () => window.removeEventListener('pagehide', flushOnPageHide);
  }, []);

  const cloneWebsiteConfig = (config: WebsiteConfig): WebsiteConfig => JSON.parse(JSON.stringify(config));

  const updateWebsiteConfig = (updates: Partial<WebsiteConfig>) => {
    if (!websiteUndoGroupTimerRef.current) {
      websiteUndoStackRef.current = [...websiteUndoStackRef.current, cloneWebsiteConfig(websiteConfigRef.current)].slice(-100);
    }
    websiteRedoStackRef.current = [];
    if (websiteUndoGroupTimerRef.current) clearTimeout(websiteUndoGroupTimerRef.current);
    websiteUndoGroupTimerRef.current = setTimeout(() => { websiteUndoGroupTimerRef.current = null; }, 700);
    const next = { ...websiteConfigRef.current, ...updates, published: false };
    websiteConfigRef.current = next;
    websiteConfigRevisionRef.current += 1;
    setWebsiteConfig(next);
    scheduleWebsiteConfigSave(next, business.id);
  };

  const undoWebsiteChange = () => {
    const previous = websiteUndoStackRef.current.pop();
    if (!previous) return false;
    if (websiteUndoGroupTimerRef.current) clearTimeout(websiteUndoGroupTimerRef.current);
    websiteUndoGroupTimerRef.current = null;
    websiteRedoStackRef.current.push(cloneWebsiteConfig(websiteConfigRef.current));
    websiteConfigRef.current = previous;
    websiteConfigRevisionRef.current += 1;
    setWebsiteConfig(previous);
    scheduleWebsiteConfigSave(previous, business.id);
    return true;
  };

  const redoWebsiteChange = () => {
    const next = websiteRedoStackRef.current.pop();
    if (!next) return false;
    websiteUndoStackRef.current.push(cloneWebsiteConfig(websiteConfigRef.current));
    websiteConfigRef.current = next;
    websiteConfigRevisionRef.current += 1;
    setWebsiteConfig(next);
    scheduleWebsiteConfigSave(next, business.id);
    return true;
  };

  const updateWebsiteSections = (sections: WebsiteConfig['sections']) => {
    updateWebsiteConfig({ sections });
  };

  const publishWebsite = async () => {
    if (websiteSaveTimer.current) clearTimeout(websiteSaveTimer.current);
    pendingWebsiteSaveRef.current = null;
    const next = { ...websiteConfigRef.current, published: true };
    const publishRevision = websiteConfigRevisionRef.current;
    try {
      const response = await fetch('/api/website-config', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...next, businessId: business.id }),
      });
      if (!response.ok) throw new Error('Publication request failed.');
      if (publishRevision === websiteConfigRevisionRef.current) {
        websiteConfigRef.current = next;
        setWebsiteConfig(next);
      } else {
        scheduleWebsiteConfigSave(websiteConfigRef.current, business.id);
      }
      const storeDomain = process.env.NEXT_PUBLIC_STORE_DOMAIN || 'ebiznis.ht';
      addNotification('success', 'Boutique publiée', `Votre boutique est disponible sur ${business.slug || next.subdomain}.${storeDomain}`);
      return true;
    } catch {
      scheduleWebsiteConfigSave(websiteConfigRef.current, business.id);
      addNotification('error', 'Publication impossible', 'Vérifiez votre connexion puis réessayez.');
      return false;
    }
  };
  // AI Assistant
  const sendAIMessage = async (userQuery: string) => {
    const userMsgId = 'msg_user_' + Date.now();
    const newMsg: AIMessage = {
      id: userMsgId,
      sender: 'user',
      content: userQuery,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setAiMessages((prev) => [...prev, newMsg]);

    // AI intelligent contextual response generator
    setTimeout(() => {
      let replyContent = '';
      let actions: AIMessage['suggestedActions'] = [];

      const queryLower = userQuery.toLowerCase();

      if (queryLower.includes('performant') || queryLower.includes('meilleur') || queryLower.includes('top') || queryLower.includes('plus vendu')) {
        const topProducts = [...products].sort((a, b) => b.totalSold - a.totalSold).slice(0, 3);
        replyContent = `D'après vos données de ventes en temps réel pour **${business.name}** :

1. 🥇 **${topProducts[0]?.name || 'Produit vedette'}** — ${topProducts[0]?.totalSold || 0} unités vendues
2. 🥈 **${topProducts[1]?.name || 'Produit 2'}** — ${topProducts[1]?.totalSold || 0} unités vendues
3. 🥉 **${topProducts[2]?.name || 'Produit 3'}** — ${topProducts[2]?.totalSold || 0} unités vendues

💡 **Recommandation IA** : La demande client est en hausse cette semaine, notamment via les paiements MonCash.`;
        actions = [
          { label: 'Ouvrir le Catalogue Produits', actionType: 'navigate', target: 'products' },
          { label: 'Voir les Rapports Analytics', actionType: 'navigate', target: 'analytics' },
        ];
      } else if (queryLower.includes('stock') || queryLower.includes('rupture') || queryLower.includes('réapprovisionner')) {
        const lowStock = products.filter((p) => p.stock <= p.minStockAlert);
        replyContent = `⚠️ **Alertes de stock prioritaires pour vos magasins :**

${lowStock.map((p) => `• **${p.name}** : Il ne reste que **${p.stock} unités** (Seuil minimum : ${p.minStockAlert}).`).join('\n')}

💡 **Action suggérée** : Initier un réapprovisionnement ou ajuster les niveaux de stock.`;
        actions = [
          { label: 'Gérer les Stocks ERP', actionType: 'navigate', target: 'inventory' },
          { label: 'Effectuer un Transfert Inter-Magasins', actionType: 'navigate', target: 'multi-store' },
        ];
      } else if (queryLower.includes('promo') || queryLower.includes('promotion') || queryLower.includes('moncash') || queryLower.includes('marketing')) {
        replyContent = `🎉 **Proposition de Campagne Flash MonCash & ebiznis.ht :**

**Titre** : "Offre Spéciale ${business.name} 🚀"
• **Offre** : 10% de remise sur les articles pour tout paiement par **MonCash** ou **NatCash**.
• **Cible recommandée** : Clients inactifs et fréquents.
• **Texte SMS suggéré** : *"Bonswa [Nom]! Pwofite 10% rabè sou ${business.websiteUrl} avèk MonCash. Kod: FLASHMC10. Valab wikenn sa sèlman!"*`;
        actions = [
          { label: 'Lancer la Campagne SMS/WhatsApp', actionType: 'navigate', target: 'marketing' },
          { label: 'Créer le Coupon de Réduction', actionType: 'navigate', target: 'promotions' },
        ];
      } else if (queryLower.includes('client') || queryLower.includes('inactif') || queryLower.includes('vip')) {
        const vipCount = customers.filter((c) => c.segment === 'vip' || c.segment === 'high-value').length;
        const inactiveCount = customers.filter((c) => c.segment === 'inactive').length;
        replyContent = `👥 **Synthèse de votre Portefeuille Client CRM :**

• **Clients VIP & Gros Comptes** : ${vipCount} comptes (Chiffre d'affaires cumulé : > $25,000)
• **Clients Inactifs à Réactiver** : ${inactiveCount} contacts n'ont pas commandé depuis plus de 60 jours.
• **Meilleur Client B2B** : *Cabinet Notarial Saint-Fort* (8 commandes, $12,450 dépensés).`;
        actions = [
          { label: 'Accéder au CRM Clients', actionType: 'navigate', target: 'customers' },
        ];
      } else {
        const realRevenue = orders.reduce((s, o) => s + (o.status !== 'cancelled' ? o.total : 0), 0);
        replyContent = `J'ai bien analysé les données de **${business.name}**. Votre chiffre d'affaires enregistré est de **${formatMoney(realRevenue)}** avec **${orders.length} commande(s)** et **${products.length} produit(s)** en catalogue. Votre score communautaire e-biznis est de **${business.communityScore ?? 0}/1000**.

Souhaitez-vous que je génère un rapport spécifique ou que je programme une action automatique ?`;
        actions = [
          { label: 'Voir le Tableau de Bord', actionType: 'navigate', target: 'dashboard' },
          { label: 'Consulter le Score Communautaire', actionType: 'navigate', target: 'community-score' },
        ];
      }

      const botReply: AIMessage = {
        id: 'msg_bot_' + Date.now(),
        sender: 'assistant',
        content: replyContent,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestedActions: actions,
      };

      setAiMessages((prev) => [...prev, botReply]);
    }, 600);
  };

  const clearAIChat = () => {
    setAiMessages([
      {
        id: 'msg_welcome_new',
        sender: 'assistant',
        content: `Conversation réinitialisée. Comment puis-je optimiser la gestion de **${business.name}** aujourd'hui ?`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestedActions: [
          { label: '📊 Quels sont mes produits les plus vendus ?', actionType: 'navigate', target: 'analytics' },
          { label: '⚠️ Quels produits dois-je réapprovisionner ?', actionType: 'navigate', target: 'inventory' },
        ],
      },
    ]);
  };

  const completeOnboarding = () => {
    setIsOnboarded(true);
    setActiveTab('website');
    addNotification('success', 'Bienvenue sur ebiznis.ht !', 'Votre espace de travail d’entreprise est configuré et prêt.');
  };

  // Keyboard shortcut for Ctrl + K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <BusinessContext.Provider
      value={{
        appMode,
        setAppMode,
        activeTab,
        setActiveTab,
        canAccessTab,
        setRolePermissions,
        currency,
        setCurrency,
        exchangeRate,
        formatMoney,
        language,
        setLanguage,
        currentUser,
        setCurrentUser,
        business,
        updateBusiness,
        switchBusiness,
        locations,
        activeLocationId,
        setActiveLocationId,
        locationFilterId,
        setLocationFilterId,
        addLocation,
        deleteLocation,
        activeLocation,
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        adjustStock,
        transferStock,
        stockMovements,
        orders,
        createOrder,
        updateOrderStatus,
        posCart,
        addToPosCart,
        removeFromPosCart,
        updatePosCartQuantity,
        clearPosCart,
        posDiscount,
        setPosDiscount,
        processPosCheckout,
        customers,
        addCustomer,
        updateCustomer,
        sendCustomerPromo,
        deliveries,
        assignDeliveryDriver,
        updateDeliveryStatus,
        employees,
        addEmployee,
        updateEmployee,
        deleteEmployee,
        updateEmployeeRole,
        toggleEmployeeStatus,
        websiteConfig,
        updateWebsiteConfig,
        undoWebsiteChange,
        redoWebsiteChange,
        updateWebsiteSections,
        publishWebsite,
        aiMessages,
        sendAIMessage,
        clearAIChat,
        selectedDepartmentFilter,
        setSelectedDepartmentFilter,
        isSidebarOpen,
        setIsSidebarOpen,
        isCommandPaletteOpen,
        setIsCommandPaletteOpen,
        notifications,
        addNotification,
        removeNotification,
        isOnboarded,
        completeOnboarding,
      }}
    >
      {children}
    </BusinessContext.Provider>
  );
};

export const useBusiness = () => {
  const context = useContext(BusinessContext);
  if (!context) {
    throw new Error('useBusiness must be used within a BusinessProvider');
  }
  return context;
};
