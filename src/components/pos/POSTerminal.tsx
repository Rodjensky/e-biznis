'use client';

import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { useBusiness } from '../../context/BusinessContext';
import { PaymentMethod } from '../../types';
import { PaymentMethodIcon, paymentMethodLabel } from '../common/PaymentMethodIcon';
import {
  Store,
  Search,
  ShoppingCart,
  Trash2,
  Plus,
  Minus,
  CheckCircle2,
  X,
  Printer,
  Sparkles,
  Lock,
  Globe
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const POSTerminal: React.FC = () => {
  const {
    products,
    posCart,
    addToPosCart,
    removeFromPosCart,
    updatePosCartQuantity,
    clearPosCart,
    posDiscount,
    setPosDiscount,
    processPosCheckout,
    formatMoney,
    activeLocation,
    locationFilterId,
    business,
    currentUser,
    updateBusiness,
    setActiveTab
  } = useBusiness();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<PaymentMethod>('moncash');
  const [customerName, setCustomerName] = useState('Client Comptoir');
  const [customerPhone, setCustomerPhone] = useState('+509 3800-0000');
  const [isProcessing, setIsProcessing] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<any | null>(null);

  const cashierName = currentUser?.name || business.name || 'Caissier';

  if (business.plan === 'basic') {
    return (
      <div className="h-[calc(100vh-4rem)] flex items-center justify-center bg-white text-slate-900 p-6 animate-fade-in">
        <div className="max-w-md w-full bg-white border border-slate-200 rounded-3xl p-8 text-center space-y-6 shadow-xl">
          <div className="w-16 h-16 rounded-2xl bg-amber-50 border border-amber-200 text-amber-500 flex items-center justify-center mx-auto shadow-xs">
            <Lock className="w-8 h-8" />
          </div>
          <div className="space-y-2">
            <span className="px-3 py-1 rounded-full bg-blue-50 text-[#00209F] text-[10px] font-bold uppercase tracking-wider border border-blue-200">
              Option Forfait Standard & Premium
            </span>
            <h2 className="text-xl font-black text-slate-900">Caisse Point de Vente (POS)</h2>
            <p className="text-xs text-slate-500 leading-relaxed">
              Le <strong>Forfait Basic ($20/mois)</strong> est configuré pour la création de votre <strong>Site Web</strong>, vos <strong>Produits</strong>, vos <strong>Clients</strong> et l'<strong>Administration</strong>.
            </p>
            <p className="text-xs text-slate-500 leading-relaxed">
              Pour débloquer la Caisse Tactile POS physique avec encaissements rapides et impression de reçus, passez au Forfait Standard.
            </p>
          </div>

          <div className="pt-2 space-y-2.5">
            <button
              onClick={() => {
                updateBusiness({ plan: 'standard' });
                try {
                  confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
                } catch (e) {}
              }}
              className="w-full py-3.5 rounded-2xl bg-[#D21034] hover:bg-[#b00d2b] text-white font-bold text-xs shadow-md transition-all active:scale-98 cursor-pointer flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Passer au Forfait Standard ($40/mois)</span>
            </button>

            <button
              onClick={() => setActiveTab('website')}
              className="w-full py-3 rounded-2xl bg-[#D21034] hover:bg-[#b00d2b] text-white font-semibold text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <Globe className="w-4 h-4" />
              <span>Aller au Website Builder</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  const categories = [
    'all',
    ...Array.from(
      new Set(
        products
          .map((product) => product.category?.trim())
          .filter((category): category is string => Boolean(category)),
      ),
    ),
  ];

  const getBranchStock = (product: (typeof products)[number]) =>
    product.locationStocks?.[activeLocation?.id] ?? 0;
  const getNetworkStock = (product: (typeof products)[number]) => {
    const locationStocks = product.locationStocks || {};
    return Object.keys(locationStocks).length > 0
      ? Object.values(locationStocks).reduce((sum, stock) => sum + stock, 0)
      : product.stock;
  };

  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.sku.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
    const hasStockInScope = locationFilterId === 'all'
      ? getNetworkStock(p) > 0
      : getBranchStock(p) > 0;
    return matchesSearch && matchesCategory && hasStockInScope;
  });

  const cartSubtotal = posCart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartTotal = Math.max(0, cartSubtotal - posDiscount);

  const handleCheckoutSubmit = async () => {
    setIsProcessing(true);
    setTimeout(async () => {
      const order = await processPosCheckout(selectedPaymentMethod, customerName, customerPhone);
      setIsProcessing(false);
      setIsPaymentModalOpen(false);
      setCompletedOrder(order);
    }, 600);
  };

  return (
    <div className="h-[calc(100vh-4rem)] flex flex-col md:flex-row bg-white text-slate-900 overflow-hidden select-none">
      {/* LEFT & CENTER: Product Catalog & Touch Grid */}
      <div className="flex-1 flex flex-col overflow-hidden border-r border-slate-200 bg-white">
        {/* POS Top Controls */}
        <div className="p-4 bg-white border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#D21034] text-white flex items-center justify-center font-bold shadow-xs">
              <Store className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-extrabold text-sm text-slate-900">Caisse Express POS</h2>
              <p className="text-[11px] text-slate-500">
                {activeLocation?.name || business.name} • Caissier :{' '}
                <span className="text-emerald-600 font-semibold">{cashierName}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-1 max-w-sm">
            <div className="search-field flex items-center gap-2 px-3 py-2 bg-slate-50 focus-within:bg-white text-xs w-full">
              <Search className="w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Scanner code-barre ou rechercher..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent text-slate-900 placeholder-slate-400 outline-none w-full"
              />
            </div>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="px-4 py-2.5 bg-white border-b border-slate-100 flex items-center gap-1.5 overflow-x-auto custom-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#D21034] text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200'
              }`}
            >
              {cat === 'all' ? 'Tout le catalogue' : cat}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="flex-1 p-4 overflow-y-auto bg-white custom-scrollbar">
          {filteredProducts.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-8 text-slate-500 space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-400">
                <Store className="w-7 h-7" />
              </div>
              <div className="space-y-1">
                <p className="text-sm font-bold text-slate-800">Aucun produit disponible dans votre caisse</p>
                <p className="text-xs text-slate-500 max-w-sm">
                  Ajoutez vos articles dans l'onglet Produits pour commencer à encaisser avec votre Caisse POS.
                </p>
              </div>
              <button
                onClick={() => setActiveTab('products')}
                className="px-4 py-2 rounded-xl bg-[#D21034] hover:bg-[#b00d2b] text-white text-xs font-bold shadow-xs transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>Ajouter un produit</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {filteredProducts.map((p) => {
                const branchStock = getBranchStock(p);
                const totalStock = getNetworkStock(p);
                const shownStock = locationFilterId === 'all' ? totalStock : branchStock;
                const isOutOfStock = shownStock <= 0;

                return (
                  <div
                    key={p.id}
                    onClick={() => !isOutOfStock && addToPosCart(p)}
                    className={`p-3 rounded-2xl border flex flex-col justify-between transition-all duration-150 relative group ${
                      isOutOfStock
                        ? 'bg-slate-50 border-slate-200 opacity-50 cursor-not-allowed'
                        : 'bg-white border-slate-200 hover:shadow-md cursor-pointer shadow-xs'
                    }`}
                  >
                    <div>
                      <div className="relative h-28 w-full rounded-xl overflow-hidden mb-2.5 bg-slate-100">
                        {p.images?.[0] ? (
                          <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-slate-300">
                            <Store className="w-8 h-8" />
                          </div>
                        )}
                        <span
                          className={`absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded text-[10px] font-bold ${
                            shownStock <= 2 ? 'bg-amber-500 text-white' : 'bg-slate-900/80 text-white'
                          }`}
                        >
                          {shownStock} {locationFilterId === 'all' ? 'au total' : 'en stock'}
                        </span>
                      </div>

                      <h4 className="font-bold text-xs text-slate-900 line-clamp-2">{p.name}</h4>
                      <p className="text-[10px] text-slate-400 font-mono mt-0.5">SKU: {p.sku}</p>
                    </div>

                    <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between">
                      <span className="font-extrabold text-sm text-[#D21034]">
                        {formatMoney(p.salePrice || p.price)}
                      </span>
                      <div className="w-7 h-7 rounded-lg bg-[#D21034]/10 group-hover:bg-[#D21034] text-[#D21034] group-hover:text-white flex items-center justify-center transition-colors">
                        <Plus className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* RIGHT PANEL: Shopping Cart & Instant Checkout */}
      <div className="w-full md:w-96 bg-white flex flex-col justify-between">
        {/* Cart Header */}
        <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-white">
          <div className="flex items-center gap-2">
            <ShoppingCart className="w-4 h-4 text-[#00209F]" />
            <h3 className="font-bold text-sm text-slate-900">Ticket de Vente</h3>
            <span className="text-xs text-slate-500 font-semibold">({posCart.length} articles)</span>
          </div>

          {posCart.length > 0 && (
            <button
              onClick={clearPosCart}
              className="text-xs text-[#D21034] hover:underline font-semibold cursor-pointer"
            >
              Vider le ticket
            </button>
          )}
        </div>

        {/* Cart Items List */}
        <div className="flex-1 p-3 overflow-y-auto space-y-2 custom-scrollbar bg-white">
          {posCart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 text-slate-400">
              <ShoppingCart className="w-12 h-12 stroke-1 text-slate-300 mb-2" />
              <p className="text-xs font-semibold text-slate-600">Ticket de caisse vide</p>
              <p className="text-[11px] text-slate-400 mt-1">Sélectionnez des articles à gauche ou scannez un code-barre.</p>
            </div>
          ) : (
            posCart.map((item) => (
              <div
                key={item.productId}
                className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3 text-xs"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  {item.image && <img src={item.image} alt={item.productName} className="w-8 h-8 rounded-lg object-cover flex-shrink-0" />}
                  <div className="truncate">
                    <p className="font-bold text-slate-900 truncate">{item.productName}</p>
                    <p className="text-[10px] text-slate-500">{formatMoney(item.price)} unitaire</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  <div className="flex items-center rounded-lg bg-white border border-slate-200 p-0.5">
                    <button
                      onClick={() => updatePosCartQuantity(item.productId, item.quantity - 1)}
                      className="p-1 hover:text-slate-900 text-slate-500 cursor-pointer"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="px-2 font-bold text-slate-900 text-xs">{item.quantity}</span>
                    <button
                      onClick={() => updatePosCartQuantity(item.productId, item.quantity + 1)}
                      className="p-1 hover:text-slate-900 text-slate-500 cursor-pointer"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>

                  <button
                    onClick={() => removeFromPosCart(item.productId)}
                    className="p-1 text-slate-400 hover:text-[#D21034] cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Cart Calculation & Action Buttons */}
        <div className="p-4 bg-white border-t border-slate-200 space-y-3">
          <div className="space-y-1.5 text-xs text-slate-500">
            <div className="flex justify-between">
              <span>Sous-total</span>
              <span className="font-semibold text-slate-900">{formatMoney(cartSubtotal)}</span>
            </div>
            {posDiscount > 0 && (
              <div className="flex justify-between text-emerald-600 font-semibold">
                <span>Remise comptoir</span>
                <span>-{formatMoney(posDiscount)}</span>
              </div>
            )}
            <div className="flex justify-between pt-2 border-t border-slate-100 text-base font-extrabold text-slate-900">
              <span>Total à Payer</span>
              <span className="text-[#00209F]">{formatMoney(cartTotal)}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              disabled={posCart.length === 0}
              onClick={() => {
                setPosDiscount(posDiscount === 0 ? 10 : 0);
              }}
              className="py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold disabled:opacity-40 cursor-pointer"
            >
              {posDiscount > 0 ? 'Annuler Remise' : '+ Remise $10'}
            </button>

            <button
              disabled={posCart.length === 0}
              onClick={() => setIsPaymentModalOpen(true)}
              className="py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-sm disabled:opacity-40 col-span-2 active:scale-98 transition-all cursor-pointer"
            >
              Encaisser {formatMoney(cartTotal)} ➔
            </button>
          </div>
        </div>
      </div>

      {/* POS Payment Modal (MonCash, NatCash, Cash, Card) */}
      {isPaymentModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/55 animate-fade-in"
          onClick={() => setIsPaymentModalOpen(false)}
        >
          <div
            className="w-full max-w-xl bg-white border border-slate-200 rounded-2xl shadow-2xl p-6 sm:p-8 space-y-6 text-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-lg font-bold tracking-tight text-slate-900">Validation du Paiement</h3>
                <p className="mt-1 text-sm text-slate-500">Montant total : <span className="text-[#00209F] font-bold">{formatMoney(cartTotal)}</span></p>
              </div>
              <button onClick={() => setIsPaymentModalOpen(false)} className="text-slate-400 hover:text-slate-700 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Payment Method Selector Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setSelectedPaymentMethod('moncash')}
                aria-pressed={selectedPaymentMethod === 'moncash'}
                className={`min-h-[72px] p-3.5 rounded-xl border flex items-center gap-3 transition-colors cursor-pointer text-left ${
                  selectedPaymentMethod === 'moncash'
                    ? 'bg-slate-50 border-slate-900 text-slate-900 ring-1 ring-slate-900'
                    : 'bg-white border-slate-200 text-slate-600 hover:border-slate-400 hover:bg-slate-50'
                }`}
              >
                <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center p-1.5">
                  <PaymentMethodIcon method="moncash" className="w-full h-full" />
                </div>
                <div className="flex-1 text-left">
                  <p className="font-semibold text-sm text-slate-900">MonCash</p>
                  <p className="text-xs text-slate-500">Digicel Haïti</p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPaymentMethod('natcash')}
                aria-pressed={selectedPaymentMethod === 'natcash'}
                className={`min-h-[72px] p-3.5 rounded-xl border flex items-center gap-3 transition-colors cursor-pointer text-left ${
                  selectedPaymentMethod === 'natcash'
                    ? 'bg-slate-50 border-slate-900 text-slate-900 ring-1 ring-slate-900'
                    : 'bg-white border-slate-200 text-slate-600 hover:border-slate-400 hover:bg-slate-50'
                }`}
              >
                <div className="w-14 h-10 rounded-lg bg-[#F0782B] flex items-center justify-center p-1">
                  <PaymentMethodIcon method="natcash" className="w-full h-full" />
                </div>
                <div className="flex-1 text-left">
                  <p className="font-semibold text-sm text-slate-900">NatCash</p>
                  <p className="text-xs text-slate-500">Natcom Haïti</p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPaymentMethod('cash')}
                aria-pressed={selectedPaymentMethod === 'cash'}
                className={`min-h-[72px] p-3.5 rounded-xl border flex items-center gap-3 transition-colors cursor-pointer text-left ${
                  selectedPaymentMethod === 'cash'
                    ? 'bg-slate-50 border-slate-900 text-slate-900 ring-1 ring-slate-900'
                    : 'bg-white border-slate-200 text-slate-600 hover:border-slate-400 hover:bg-slate-50'
                }`}
              >
                <div className="w-10 h-10 rounded-lg flex items-center justify-center text-emerald-700">
                  <PaymentMethodIcon method="cash" className="w-6 h-6" />
                </div>
                <div className="flex-1 text-left">
                  <p className="font-semibold text-sm text-slate-900">Espèces Cash</p>
                  <p className="text-xs text-slate-500">Gourdes ou USD</p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPaymentMethod('card')}
                aria-pressed={selectedPaymentMethod === 'card'}
                className={`min-h-[72px] p-3.5 rounded-xl border flex items-center gap-3 transition-colors cursor-pointer text-left ${
                  selectedPaymentMethod === 'card'
                    ? 'bg-slate-50 border-slate-900 text-slate-900 ring-1 ring-slate-900'
                    : 'bg-white border-slate-200 text-slate-600 hover:border-slate-400 hover:bg-slate-50'
                }`}
              >
                <div className="w-10 h-10 rounded-lg flex items-center justify-center text-blue-800">
                  <PaymentMethodIcon method="card" className="w-6 h-6" />
                </div>
                <div className="flex-1 text-left">
                  <p className="font-semibold text-sm text-slate-900">Carte Bancaire</p>
                  <p className="text-xs text-slate-500">Visa / Mastercard</p>
                </div>
              </button>
            </div>

            {/* Customer info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Nom du client</label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-900 outline-none focus:border-slate-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Téléphone Client</label>
                <input
                  type="text"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-900 outline-none focus:border-slate-500"
                />
              </div>
            </div>

            {/* Submit checkout */}
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setIsPaymentModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold cursor-pointer"
              >
                Annuler
              </button>
              <button
                type="button"
                disabled={isProcessing}
                onClick={handleCheckoutSubmit}
                className="px-6 py-3 rounded-lg bg-[#D21034] hover:bg-[#b00d2b] text-white text-sm font-bold flex items-center gap-2 cursor-pointer"
              >
                {isProcessing ? 'Validation...' : `Valider Vente ${formatMoney(cartTotal)}`}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Sale Receipt Confirmation Modal */}
      {completedOrder && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/55 animate-fade-in"
          onClick={() => setCompletedOrder(null)}
        >
          <div
            className="w-full max-w-md bg-white text-slate-900 rounded-xl shadow-2xl p-6 sm:p-7 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0"><CheckCircle2 className="w-5 h-5" /></div>
              <div><h3 className="font-bold text-lg leading-tight">Paiement reçu</h3><p className="mt-1 text-sm text-slate-500">Commande #{completedOrder.orderNumber}</p></div>
            </div>
<div className="bg-slate-50 p-4 rounded-lg space-y-3">
              <div className="flex items-baseline justify-between gap-4"><span className="text-sm text-slate-500">Montant payé</span><span className="text-lg font-bold tabular-nums">{formatMoney(completedOrder.total)}</span></div>
              <div className="flex items-center justify-between gap-4 text-sm"><span className="text-slate-500">Mode</span><span className="inline-flex items-center gap-2 font-semibold"><PaymentMethodIcon method={completedOrder.paymentMethod} className="h-5 w-5" />{completedOrder.paymentMethod === 'cash' ? 'Espèces' : completedOrder.paymentMethod === 'card' ? 'Carte bancaire' : completedOrder.paymentMethod === 'transfer' ? 'Virement' : completedOrder.paymentMethod === 'natcash' ? 'NatCash' : 'MonCash'}</span></div>
              <div className="flex justify-between gap-4 text-sm"><span className="text-slate-500">Caissier</span><span className="font-semibold">{cashierName}</span></div>
            </div>
<div className="flex gap-2 pt-2">
              <button
                onClick={() => setCompletedOrder(null)}
                className="flex-1 py-2.5 rounded-lg border border-slate-300 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Nouvelle Vente
              </button>
              <button
                onClick={() => window.print()}
                className="flex-1 py-2.5 rounded-lg bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                Imprimer Reçu
              </button>
            </div>
          </div>
        </div>
      )}

      {completedOrder && createPortal(
        <section className="printable-area pos-receipt-print hidden" aria-label="Reçu de vente">
          <header className="pos-receipt-center">
            <h1>{business.name}</h1>
            {activeLocation?.name && <p>{activeLocation.name}</p>}
            {business.address && <p>{business.address}{business.commune ? `, ${business.commune}` : ''}</p>}
            {business.phone && <p>{business.phone}</p>}
          </header>
          <div className="pos-receipt-rule" />
          <p>Reçu de vente</p>
          <p>Commande : {completedOrder.orderNumber}</p>
          <p>Date : {new Date(completedOrder.createdAt).toLocaleString('fr-HT')}</p>
          <p>Caissier : {cashierName}</p>
          <p>Paiement : {paymentMethodLabel(completedOrder.paymentMethod)}</p>
          <div className="pos-receipt-rule" />
          <div className="pos-receipt-items">
            {(completedOrder.items || []).map((item: { productName: string; quantity: number; price: number }, index: number) => (
              <div key={`${item.productName}-${index}`}>
                <strong>{item.productName}</strong>
                <span>{item.quantity} × {formatMoney(item.price)} <b>{formatMoney(item.quantity * item.price)}</b></span>
              </div>
            ))}
          </div>
          <div className="pos-receipt-rule" />
          <div className="pos-receipt-total"><span>Sous-total</span><span>{formatMoney(completedOrder.subtotal)}</span></div>
          {completedOrder.discount > 0 && <div className="pos-receipt-total"><span>Remise</span><span>-{formatMoney(completedOrder.discount)}</span></div>}
          {completedOrder.tax > 0 && <div className="pos-receipt-total"><span>Taxes</span><span>{formatMoney(completedOrder.tax)}</span></div>}
          {completedOrder.deliveryFee > 0 && <div className="pos-receipt-total"><span>Livraison</span><span>{formatMoney(completedOrder.deliveryFee)}</span></div>}
          <div className="pos-receipt-total pos-receipt-grand-total"><strong>Total payé</strong><strong>{formatMoney(completedOrder.total)}</strong></div>
          <div className="pos-receipt-rule" />
          <p className="pos-receipt-center">Merci de votre achat.</p>
        </section>,
        document.body
      )}
    </div>
  );
};
