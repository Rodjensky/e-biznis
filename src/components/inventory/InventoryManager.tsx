'use client';

import React, { useState } from 'react';
import { useBusiness } from '../../context/BusinessContext';
import { Product } from '../../types';
import {
  Boxes,
  AlertTriangle,
  ArrowRightLeft,
  Plus,
  Minus,
  Search,
  History,
  Building,
  CheckCircle2,
  X,
  FileSpreadsheet,
  RefreshCw
} from 'lucide-react';

export const InventoryManager: React.FC = () => {
  const {
    products,
    locations,
    activeLocation,
    locationFilterId,
    adjustStock,
    transferStock,
    stockMovements,
    formatMoney
  } = useBusiness();

  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'stock' | 'movements'>('stock');
  const [isAdjustModalOpen, setIsAdjustModalOpen] = useState(false);
  const [isTransferModalOpen, setIsTransferModalOpen] = useState(false);

  // Adjust stock state
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [adjustQty, setAdjustQty] = useState<string>('5');
  const [adjustReason, setAdjustReason] = useState('Réception nouvelle commande');
  const [adjustType, setAdjustType] = useState<'add' | 'remove'>('add');

  // Transfer state
  const [transferProductId, setTransferProductId] = useState<string>(products[0]?.id || '');
  const [fromLocId, setFromLocId] = useState<string>('loc_warehouse');
  const [toLocId, setToLocId] = useState<string>('loc_petionville');
  const [transferQty, setTransferQty] = useState<string>('2');

  const totalInventoryValue = products.reduce((sum, p) => sum + p.cost * p.stock, 0);
  const lowStockCount = products.filter((p) => p.stock <= p.minStockAlert).length;
  const outOfStockCount = products.filter((p) => p.stock === 0).length;
  const visibleLocations = locationFilterId === 'all'
    ? locations
    : locations.filter((location) => location.id === locationFilterId);

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.sku.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAdjustSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProduct) return;
    const qty = parseInt(adjustQty, 10) || 0;
    const delta = adjustType === 'add' ? qty : -qty;
    adjustStock(selectedProduct.id, activeLocation.id, delta, adjustReason);
    setIsAdjustModalOpen(false);
  };

  const handleTransferSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const qty = parseInt(transferQty, 10) || 0;
    transferStock(transferProductId, fromLocId, toLocId, qty);
    setIsTransferModalOpen(false);
  };

  return (
    <div className="p-4 md:p-8 space-y-6 max-w-7xl mx-auto animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Gestion des Stocks & Entrepôt (ERP)
          </h1>
          <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Contrôle d'inventaire multi-succursales synchronisé en temps réel avec le POS et les canaux de vente.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsTransferModalOpen(true)}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 text-xs font-semibold border border-slate-200 dark:border-slate-700 transition-colors"
          >
            <ArrowRightLeft className="w-4 h-4 text-rkhub-500" />
            Transfert Inter-Magasins
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-card">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Valeur Totale Stock</span>
          <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
            {formatMoney(totalInventoryValue)}
          </h3>
          <p className="text-[11px] text-slate-400 mt-1">Évalué au coût d'achat unitaire</p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-card">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Articles en Catalogue</span>
          <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
            {products.length} références
          </h3>
          <p className="text-[11px] text-slate-400 mt-1">Répartis sur 4 sites en Haïti</p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-card">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Alertes Stock Faible</span>
          <h3 className={`text-2xl font-extrabold mt-1 ${lowStockCount > 0 ? 'text-amber-500' : 'text-slate-900 dark:text-white'}`}>
            {lowStockCount} alertes
          </h3>
          <p className="text-[11px] text-slate-400 mt-1">Sous le seuil de sécurité</p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-card">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Ruptures Totales</span>
          <h3 className="text-2xl font-extrabold text-emerald-600 mt-1">
            {outOfStockCount} produit(s)
          </h3>
          <p className="text-[11px] text-slate-400 mt-1">Taux de disponibilité 98.2%</p>
        </div>
      </div>

      {/* Tabs Switcher & Search */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1 border border-slate-200 dark:border-slate-700 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('stock')}
            className={`px-4 py-1.5 rounded-lg transition-colors ${
              activeTab === 'stock' ? 'bg-white dark:bg-slate-900 text-rkhub-600 shadow-sm' : 'text-slate-500'
            }`}
          >
            Vue des Stocks par Succursale
          </button>
          <button
            onClick={() => setActiveTab('movements')}
            className={`px-4 py-1.5 rounded-lg transition-colors ${
              activeTab === 'movements' ? 'bg-white dark:bg-slate-900 text-rkhub-600 shadow-sm' : 'text-slate-500'
            }`}
          >
            Historique des Mouvements (Audit Trail)
          </button>
        </div>

        {activeTab === 'stock' && (
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Filtrer un produit ou SKU..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent text-slate-900 dark:text-white placeholder-slate-400 outline-none w-full"
            />
          </div>
        )}
      </div>

      {/* Tab 1: Stock View Table */}
      {activeTab === 'stock' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="text-slate-400 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-850">
                  <th className="py-3.5 px-4 font-semibold">Produit & Référence</th>
                  {visibleLocations.map((location) => <th key={location.id} className="py-3.5 px-4 font-semibold">{location.name}</th>)}
                  {locationFilterId === 'all' && <><th className="py-3.5 px-4 font-semibold">Total réseau</th><th className="py-3.5 px-4 font-semibold">Non réparti</th></>}
                  <th className="py-3.5 px-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                {filteredProducts.map((p) => {
                  const scopedStock = locationFilterId === 'all' ? p.stock : p.locationStocks?.[locationFilterId] ?? 0;
                  const isLow = scopedStock <= p.minStockAlert;
                  return (
                    <tr key={p.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <img src={p.images[0]} alt={p.name} className="w-9 h-9 rounded-xl object-cover ring-1 ring-slate-200 dark:ring-slate-700" />
                          <div>
                            <p className="font-bold text-slate-900 dark:text-white">{p.name}</p>
                            <p className="text-[10px] text-slate-400 font-mono">SKU: {p.sku}</p>
                          </div>
                        </div>
                      </td>
                      {visibleLocations.map((location) => (
                        <td key={location.id} className="py-3 px-4 font-semibold text-slate-700 dark:text-slate-300">{p.locationStocks?.[location.id] ?? 0}</td>
                      ))}
                      {locationFilterId === 'all' && <><td className="py-3 px-4 font-extrabold">{p.stock} unités</td><td className="py-3 px-4 text-amber-600">{Math.max(0, p.stock - Object.values(p.locationStocks || {}).reduce((sum, quantity) => sum + quantity, 0))}</td></>}
                      <td className="py-3 px-4 text-right">
                        <button
                          onClick={() => {
                            setSelectedProduct(p);
                            setIsAdjustModalOpen(true);
                          }}
                          className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-[#D21034] hover:text-white text-slate-700 dark:text-slate-300 text-xs font-semibold transition-colors"
                        >
                          Ajuster Stock
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 2: Stock Movements Audit Trail */}
      {activeTab === 'movements' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="text-slate-400 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-850">
                  <th className="py-3.5 px-4 font-semibold">Date & Heure</th>
                  <th className="py-3.5 px-4 font-semibold">Produit</th>
                  <th className="py-3.5 px-4 font-semibold">Type de Mouvement</th>
                  <th className="py-3.5 px-4 font-semibold">Quantité</th>
                  <th className="py-3.5 px-4 font-semibold">Emplacement / Trajet</th>
                  <th className="py-3.5 px-4 font-semibold">Référence & Responsable</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                {stockMovements.map((mov) => {
                  let badge = 'bg-slate-100 text-slate-700';
                  if (mov.type === 'in') badge = 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300';
                  if (mov.type === 'transfer') badge = 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300';
                  if (mov.type === 'pos_sale' || mov.type === 'web_sale') badge = 'bg-purple-50 text-purple-700 dark:bg-purple-950/40 dark:text-purple-300';

                  return (
                    <tr key={mov.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                      <td className="py-3 px-4 text-slate-500">
                        {new Date(mov.timestamp).toLocaleString('fr-FR', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })}
                      </td>
                      <td className="py-3 px-4 font-bold text-slate-900 dark:text-white">
                        {mov.productName}
                      </td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${badge}`}>
                          {mov.type.replace('_', ' ')}
                        </span>
                      </td>
                      <td className={`py-3 px-4 font-extrabold ${mov.quantity > 0 ? 'text-emerald-600' : 'text-slate-900 dark:text-white'}`}>
                        {mov.quantity > 0 ? `+${mov.quantity}` : mov.quantity}
                      </td>
                      <td className="py-3 px-4 text-slate-600 dark:text-slate-300">
                        {mov.sourceLocation} {mov.targetLocation && `➔ ${mov.targetLocation}`}
                      </td>
                      <td className="py-3 px-4">
                        <p className="font-semibold text-slate-800 dark:text-slate-200">{mov.reference}</p>
                        <p className="text-[10px] text-slate-400">{mov.performedBy}</p>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Adjust Stock Modal */}
      {isAdjustModalOpen && selectedProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in"
          onClick={() => setIsAdjustModalOpen(false)}
        >
          <div
            className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-bold text-base text-slate-900 dark:text-white">
                Ajuster Stock : {selectedProduct.name}
              </h3>
              <button onClick={() => setIsAdjustModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAdjustSubmit} className="space-y-4 text-xs">
              <div className="flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1">
                <button
                  type="button"
                  onClick={() => setAdjustType('add')}
                  className={`flex-1 py-1.5 rounded-lg font-bold transition-all ${
                    adjustType === 'add' ? 'bg-emerald-600 text-white' : 'text-slate-500'
                  }`}
                >
                  + Ajouter du Stock
                </button>
                <button
                  type="button"
                  onClick={() => setAdjustType('remove')}
                  className={`flex-1 py-1.5 rounded-lg font-bold transition-all ${
                    adjustType === 'remove' ? 'bg-rose-600 text-white' : 'text-slate-500'
                  }`}
                >
                  - Retirer du Stock
                </button>
              </div>

              <div>
                <label className="block font-semibold mb-1">Quantité</label>
                <input
                  type="number"
                  min="1"
                  required
                  value={adjustQty}
                  onChange={(e) => setAdjustQty(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Emplacement affecté</label>
                <input
                  type="text"
                  disabled
                  value={activeLocation.name}
                  className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-500 outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Motif / Justification</label>
                <input
                  type="text"
                  required
                  value={adjustReason}
                  onChange={(e) => setAdjustReason(e.target.value)}
                  placeholder="Ex: Arrivage cargaison Miami"
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAdjustModalOpen(false)}
                  className="px-3 py-2 rounded-xl border text-slate-600"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#D21034] hover:bg-[#b00d2b] text-white font-bold transition-colors"
                >
                  Valider l'Ajustement
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Transfer Stock Modal */}
      {isTransferModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in"
          onClick={() => setIsTransferModalOpen(false)}
        >
          <div
            className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-bold text-base text-slate-900 dark:text-white">
                Transfert de Marchandises Inter-Magasins
              </h3>
              <button onClick={() => setIsTransferModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleTransferSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold mb-1">Article à transférer</label>
                <select
                  value={transferProductId}
                  onChange={(e) => setTransferProductId(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none"
                >
                  {products.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} (Total: {p.stock} unités)
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Depuis (Source)</label>
                  <select
                    value={fromLocId}
                    onChange={(e) => setFromLocId(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none"
                  >
                    {locations.map((loc) => (
                      <option key={loc.id} value={loc.id}>{loc.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold mb-1">Vers (Destination)</label>
                  <select
                    value={toLocId}
                    onChange={(e) => setToLocId(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none"
                  >
                    {locations.filter((l) => l.id !== fromLocId).map((loc) => (
                      <option key={loc.id} value={loc.id}>{loc.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1">Nombre d'unités à déplacer</label>
                <input
                  type="number"
                  min="1"
                  required
                  value={transferQty}
                  onChange={(e) => setTransferQty(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsTransferModalOpen(false)}
                  className="px-3 py-2 rounded-xl border text-slate-600"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#D21034] hover:bg-[#b00d2b] text-white font-bold transition-colors"
                >
                  Exécuter le Transfert
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};


