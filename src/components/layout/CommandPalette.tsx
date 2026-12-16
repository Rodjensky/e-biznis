'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useBusiness, NavigationTab } from '../../context/BusinessContext';
import {
  Search,
  Package,
  ShoppingCart,
  Users,
  Store,
  Globe,
  BarChart3,
  Building,
  ShieldCheck,
  Tag,
  Boxes,
  X,
  ArrowRight
} from 'lucide-react';

interface QuickActionItem {
  label: string;
  tab: NavigationTab;
  icon: React.ElementType;
  desc: string;
}

export const CommandPalette: React.FC = () => {
  const {
    isCommandPaletteOpen,
    setIsCommandPaletteOpen,
    setActiveTab,
    products,
    orders,
    customers,
    formatMoney
  } = useBusiness();

  const [searchQuery, setSearchQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isCommandPaletteOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setSearchQuery('');
    }
  }, [isCommandPaletteOpen]);

  if (!isCommandPaletteOpen) return null;

  const query = searchQuery.toLowerCase().trim();

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(query) ||
      p.sku.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query)
  ).slice(0, 4);

  const filteredOrders = orders.filter(
    (o) =>
      o.orderNumber.toLowerCase().includes(query) ||
      o.customerName.toLowerCase().includes(query) ||
      o.paymentMethod.toLowerCase().includes(query)
  ).slice(0, 3);

  const filteredCustomers = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(query) ||
      c.phone.includes(query) ||
      c.commune.toLowerCase().includes(query)
  ).slice(0, 3);

  const allActions: QuickActionItem[] = [
    { label: 'Point de Vente (POS)', tab: 'pos', icon: Store, desc: 'Lancer une nouvelle vente caisse rapide' },
    { label: 'Site Web Builder', tab: 'website', icon: Globe, desc: 'Éditer les blocs et publier sur technozi.ht' },
    { label: 'Stocks & Entrepôt (ERP)', tab: 'inventory', icon: Boxes, desc: 'Voir les alertes et transferts inter-boutiques' },
    { label: 'Analytique & BI', tab: 'analytics', icon: BarChart3, desc: 'Consulter le chiffre d’affaires et rétention' },
    { label: 'Score Communautaire (847/1000)', tab: 'community-score', icon: ShieldCheck, desc: 'Indice de réputation et conformité' },
    { label: 'Multi-Boutiques', tab: 'multi-store', icon: Building, desc: 'Pétion-Ville, Delmas, Cap-Haïtien' },
  ];

  const navigationActions = allActions.filter(
    (a) =>
      a.label.toLowerCase().includes(query) ||
      a.desc.toLowerCase().includes(query)
  );

  const handleSelectTab = (tab: NavigationTab) => {
    setActiveTab(tab);
    setIsCommandPaletteOpen(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-slate-950/60 backdrop-blur-sm animate-fade-in"
      onClick={() => setIsCommandPaletteOpen(false)}
    >
      <div
        className="w-full max-w-2xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="search-field flex items-center gap-3 px-4 py-3.5 mb-2">
          <Search className="w-5 h-5 text-rkhub-500" />
          <input
            ref={inputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Rechercher un produit, une commande, un client ou une action rapide..."
            className="flex-1 bg-transparent text-sm text-slate-900 dark:text-white placeholder-slate-400 outline-none"
          />
          <button
            onClick={() => setIsCommandPaletteOpen(false)}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results Container */}
        <div className="max-h-[60vh] overflow-y-auto p-3 space-y-4 custom-scrollbar">
          {/* Quick Navigation / Actions */}
          {navigationActions.length > 0 && (
            <div>
              <div className="px-3 pb-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                Modules & Raccourcis
              </div>
              <div className="space-y-1">
                {navigationActions.map((action, idx) => {
                  const Icon = action.icon;
                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelectTab(action.tab)}
                      className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-left transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-rkhub-50 dark:bg-rkhub-950/40 text-rkhub-600 dark:text-rkhub-400 flex items-center justify-center flex-shrink-0">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-slate-900 dark:text-white group-hover:text-rkhub-600 dark:group-hover:text-rkhub-400 transition-colors">
                            {action.label}
                          </p>
                          <p className="text-[11px] text-slate-400">{action.desc}</p>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-rkhub-500 transform group-hover:translate-x-0.5 transition-all" />
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Products Results */}
          {filteredProducts.length > 0 && (
            <div>
              <div className="px-3 pb-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                Produits ({filteredProducts.length})
              </div>
              <div className="space-y-1">
                {filteredProducts.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => handleSelectTab('products')}
                    className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-left transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <img src={p.images[0]} alt={p.name} className="w-9 h-9 rounded-lg object-cover flex-shrink-0 ring-1 ring-slate-200 dark:ring-slate-700" />
                      <div>
                        <p className="text-xs font-semibold text-slate-900 dark:text-white group-hover:text-rkhub-600 transition-colors">
                          {p.name}
                        </p>
                        <p className="text-[11px] text-slate-400">
                          SKU: {p.sku} • Stock: {p.stock} unités
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-slate-900 dark:text-white">
                      {formatMoney(p.salePrice || p.price)}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Orders Results */}
          {filteredOrders.length > 0 && (
            <div>
              <div className="px-3 pb-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                Commandes ({filteredOrders.length})
              </div>
              <div className="space-y-1">
                {filteredOrders.map((o) => (
                  <button
                    key={o.id}
                    onClick={() => handleSelectTab('orders')}
                    className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-left transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-blue-50 dark:bg-blue-950/40 text-blue-600 flex items-center justify-center font-bold text-xs">
                        {o.orderNumber}
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-slate-900 dark:text-white">
                          {o.customerName}
                        </p>
                        <p className="text-[11px] text-slate-400">
                          Source : {o.source.toUpperCase()} • Paiement : {o.paymentMethod.toUpperCase()}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-emerald-600">
                      {formatMoney(o.total)}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Customers Results */}
          {filteredCustomers.length > 0 && (
            <div>
              <div className="px-3 pb-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                Clients ({filteredCustomers.length})
              </div>
              <div className="space-y-1">
                {filteredCustomers.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => handleSelectTab('customers')}
                    className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-left transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 flex items-center justify-center font-bold text-xs">
                        {c.name.substring(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-slate-900 dark:text-white">
                          {c.name}
                        </p>
                        <p className="text-[11px] text-slate-400">
                          {c.phone} • {c.commune} • {c.segment.toUpperCase()}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                      {c.ordersCount} cmd(s)
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {query && filteredProducts.length === 0 && filteredOrders.length === 0 && filteredCustomers.length === 0 && navigationActions.length === 0 && (
            <div className="py-12 text-center text-slate-400 text-xs">
              Aucun résultat pour "<span className="text-slate-600 dark:text-slate-200 font-semibold">{searchQuery}</span>".
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-850 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
          <div className="flex items-center gap-3">
            <span>Navigation rapide avec les touches fléchées</span>
            <span>•</span>
            <span>Échap pour fermer</span>
          </div>
          <span className="font-semibold text-rkhub-600">RKHUB Global Command</span>
        </div>
      </div>
    </div>
  );
};
