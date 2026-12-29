'use client';

import { createPortal } from 'react-dom';
import React, { useState } from 'react';
import { useBusiness } from '../../context/BusinessContext';
import { Order, OrderStatus } from '../../types';
import { PaymentMethodIcon, paymentMethodLabel } from '../common/PaymentMethodIcon';
import {
  ShoppingCart,
  Search,
  Filter,
  Eye,
  CheckCircle2,
  Clock,
  Truck,
  Printer,
  FileText,
  RotateCcw,
  X,
  Phone,
  MapPin,
  Calendar,
  DollarSign
} from 'lucide-react';

const statusLabels: Record<OrderStatus, string> = {
  pending: 'En attente', confirmed: 'Confirmée', preparing: 'En préparation',
  ready: 'Prête', shipped: 'En livraison', delivered: 'Livrée', cancelled: 'Annulée',
};

function statusLabel(order: Order, status = order.status) {
  if (status === 'delivered') {
    if (order.source === 'pos') return 'Vente terminée';
    if (order.deliveryType === 'pickup') return 'Retirée';
  }
  return statusLabels[status];
}

export const OrderManagement: React.FC = () => {
  const { orders, updateOrderStatus, formatMoney, business } = useBusiness();

  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isInvoiceModalOpen, setIsInvoiceModalOpen] = useState(false);

  const statuses: { id: string; label: string }[] = [
    { id: 'all', label: 'Toutes' },
    { id: 'pending', label: 'En attente' },
    { id: 'confirmed', label: 'Confirmées' },
    { id: 'preparing', label: 'En préparation' },
    { id: 'ready', label: 'Prêtes' },
    { id: 'shipped', label: 'En livraison' },
    { id: 'delivered', label: 'Terminées' },
    { id: 'cancelled', label: 'Annulées' },
  ];

  const filteredOrders = orders.filter((o) => {
    const matchesSearch =
      o.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.customerPhone.includes(searchQuery);
    const matchesStatus = selectedStatus === 'all' || o.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="p-4 md:p-8 space-y-6 max-w-7xl mx-auto animate-fade-in">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Gestion des Commandes
          </h1>
          <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Suivi en temps réel des ventes en ligne, commandes caisse POS et commandes Marketplace Haïti.
          </p>
        </div>
      </div>

      {/* Filter Tabs & Search */}
      <div className="space-y-3">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 custom-scrollbar">
          {statuses.map((st) => (
            <button
              key={st.id}
              onClick={() => setSelectedStatus(st.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                selectedStatus === st.id
                  ? 'bg-[#D21034] text-white shadow-sm'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
              }`}
            >
              {st.label}
            </button>
          ))}
        </div>

        <div className="search-field flex items-center gap-2.5 px-3 py-2 bg-white dark:bg-slate-900 border text-xs w-full max-w-md">
          <Search className="w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Rechercher par n° commande, client ou téléphone..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent text-slate-900 dark:text-white placeholder-slate-400 outline-none w-full"
          />
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="text-slate-400 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-850">
                <th className="py-3.5 px-4 font-semibold">N° Commande</th>
                <th className="py-3.5 px-4 font-semibold">Client</th>
                <th className="py-3.5 px-4 font-semibold">Date & Heure</th>
                <th className="py-3.5 px-4 font-semibold">Canal</th>
                <th className="py-3.5 px-4 font-semibold">Paiement</th>
                <th className="py-3.5 px-4 font-semibold">Statut</th>
                <th className="py-3.5 px-4 font-semibold">Total</th>
                <th className="py-3.5 px-4 font-semibold text-right">Détails</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
              {filteredOrders.map((order) => {
                let badgeColor = 'bg-slate-100 text-slate-700';
                if (order.status === 'delivered') badgeColor = 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300';
                if (order.status === 'preparing') badgeColor = 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300';
                if (order.status === 'shipped') badgeColor = 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300';

                return (
                  <tr
                    key={order.id}
                    onClick={() => setSelectedOrder(order)}
                    className="hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer transition-colors"
                  >
                    <td className="py-3 px-4 font-bold text-rkhub-600">{order.orderNumber}</td>
                    <td className="py-3 px-4">
                      <p className="font-semibold text-slate-900 dark:text-white truncate max-w-[150px]">{order.customerName}</p>
                      <p className="text-[10px] text-slate-400">{order.customerPhone}</p>
                    </td>
                    <td className="py-3 px-4 text-slate-500">
                      {new Date(order.createdAt).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' })}
                    </td>
                    <td className="py-3 px-4 uppercase text-[10px] font-bold text-slate-500">
                      {order.source}
                    </td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center gap-2 text-[10px] font-bold text-slate-700 dark:text-slate-300">
                        <PaymentMethodIcon method={order.paymentMethod} className="h-4 w-4" />
                        {paymentMethodLabel(order.paymentMethod)}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${badgeColor}`}>
                        {statusLabel(order)}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-extrabold text-slate-900 dark:text-white">
                      {formatMoney(order.total)}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedOrder(order);
                        }}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rkhub-600 hover:bg-slate-100 dark:hover:bg-slate-800"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Detail Modal with Visual Timeline */}
      {selectedOrder && !isInvoiceModalOpen && createPortal(
        <div
          className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm"
          onClick={() => setSelectedOrder(null)}
        >
          <div
            className="w-full max-w-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl p-6 space-y-6 max-h-[90vh] overflow-y-auto custom-scrollbar"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white flex flex-wrap items-center gap-2">
                  Commande {selectedOrder.orderNumber}
                  <span className="text-xs px-2 py-0.5 rounded-full uppercase bg-blue-50 text-blue-600 font-semibold">
                    {statusLabel(selectedOrder)}
                  </span>
                </h3>
                <p className="text-xs text-slate-400">
                  Passée le {new Date(selectedOrder.createdAt).toLocaleString('fr-FR')}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsInvoiceModalOpen(true)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 text-xs font-semibold transition-colors"
                >
                  <FileText className="w-3.5 h-3.5" />
                  Facture / Reçu
                </button>
                <button
                  onClick={() => setSelectedOrder(null)}
                  className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {!(selectedOrder.source === 'pos' && ['delivered', 'cancelled'].includes(selectedOrder.status)) && (
              <label className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
                Statut de la commande
                <select
                  value={selectedOrder.status}
                  onChange={(event) => {
                    const status = event.target.value as OrderStatus;
                    updateOrderStatus(selectedOrder.id, status);
                    setSelectedOrder({ ...selectedOrder, status });
                  }}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
                >
                  {(Object.keys(statusLabels) as OrderStatus[]).map(status => (
                    <option key={status} value={status}>{statusLabel(selectedOrder, status)}</option>
                  ))}
                </select>
              </label>
            )}

            {/* Customer & Delivery Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800 space-y-1.5">
                <p className="font-bold text-slate-400 uppercase text-[10px]">Client</p>
                <p className="font-bold text-slate-900 dark:text-white">{selectedOrder.customerName}</p>
                <p className="text-slate-500">{selectedOrder.customerPhone}</p>
                {selectedOrder.customerEmail && <p className="text-slate-500">{selectedOrder.customerEmail}</p>}
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800 space-y-1.5">
                <p className="font-bold text-slate-400 uppercase text-[10px]">Mode de Réception</p>
                <p className="font-bold text-slate-900 dark:text-white capitalize">{selectedOrder.deliveryType === 'home' ? 'Livraison à Domicile' : 'Retrait en Boutique'}</p>
                {selectedOrder.deliveryAddress && (
                  <p className="text-slate-500">{selectedOrder.deliveryAddress}, {selectedOrder.deliveryCommune}</p>
                )}
                {selectedOrder.driverName && <p className="text-emerald-600 font-semibold">Livreur : {selectedOrder.driverName}</p>}
              </div>
            </div>

            {/* Product Items Table */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Articles Commandés</h4>
              <div className="divide-y divide-slate-100 dark:divide-slate-800 border border-slate-100 dark:border-slate-800 rounded-xl overflow-hidden text-xs">
                {selectedOrder.items.map((item, idx) => (
                  <div key={idx} className="p-3 flex items-center justify-between gap-3 bg-white dark:bg-slate-900">
                    <div className="flex items-center gap-3">
                      {item.image && <img src={item.image} alt={item.productName} className="w-9 h-9 rounded-lg object-cover" />}
                      <div>
                        <p className="font-bold text-slate-900 dark:text-white">{item.productName}</p>
                        <p className="text-[11px] text-slate-400">SKU: {item.sku} • Qté: {item.quantity}</p>
                      </div>
                    </div>
                    <span className="font-extrabold text-slate-900 dark:text-white">
                      {formatMoney(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Total summary */}
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-850 space-y-1 text-xs text-slate-600 dark:text-slate-400">
              <div className="flex justify-between">
                <span>Sous-total</span>
                <span className="font-semibold text-slate-900 dark:text-white">{formatMoney(selectedOrder.subtotal)}</span>
              </div>
              {selectedOrder.deliveryFee > 0 && (
                <div className="flex justify-between">
                  <span>Frais de livraison</span>
                  <span className="font-semibold text-slate-900 dark:text-white">{formatMoney(selectedOrder.deliveryFee)}</span>
                </div>
              )}
              {selectedOrder.discount > 0 && (
                <div className="flex justify-between text-emerald-600">
                  <span>Remise appliquée</span>
                  <span className="font-semibold">-{formatMoney(selectedOrder.discount)}</span>
                </div>
              )}
              <div className="flex justify-between pt-2 border-t border-slate-200 dark:border-slate-700 text-sm font-extrabold text-slate-900 dark:text-white">
                <span className="inline-flex items-center gap-1.5"><PaymentMethodIcon method={selectedOrder.paymentMethod} className="h-4 w-4" /> {selectedOrder.paymentStatus === 'paid' ? 'Total payé' : 'Total'} ({paymentMethodLabel(selectedOrder.paymentMethod)})</span>
                <span className="text-rkhub-600">{formatMoney(selectedOrder.total)}</span>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}

      {isInvoiceModalOpen && selectedOrder && createPortal(
        <div className="order-receipt-layer fixed inset-0 z-[160] flex items-center justify-center bg-slate-950/70 p-3 backdrop-blur-sm"
          onClick={() => setIsInvoiceModalOpen(false)}
          onKeyDown={event => { if (event.key === 'Escape') setIsInvoiceModalOpen(false); }}>
          <div role="dialog" aria-modal="true" aria-labelledby="receipt-title"
            className="flex max-h-full w-full max-w-sm flex-col overflow-hidden rounded-2xl bg-white text-slate-950 shadow-2xl"
            onClick={event => event.stopPropagation()}>
            <article className="order-ticket printable-area overflow-y-auto px-6 py-5 text-xs leading-5 tabular-nums [overflow-wrap:anywhere]">
              <header className="text-center">
                {business.logo && <img src={business.logo} alt="" className="mx-auto mb-2 h-12 w-12 object-contain" />}
                <h2 className="mb-1 text-xl font-extrabold tracking-tight">{business.name}</h2>
                <p>{[business.address, business.commune].filter(Boolean).join(', ')}</p>
                {business.phone && <p>Tél. {business.phone}</p>}
                {business.email && <p>{business.email}</p>}
                <h3 id="receipt-title" className="mt-4 font-bold uppercase tracking-widest">
                  {selectedOrder.status === 'cancelled' ? 'Commande annulée' : selectedOrder.paymentStatus === 'paid' ? 'Reçu de paiement' : selectedOrder.paymentStatus === 'refunded' ? 'Remboursement' : 'Facture'}
                </h3>
              </header>
              <div className="ticket-section">
                <p className="flex justify-between gap-3">Commande <strong>{selectedOrder.orderNumber}</strong></p>
                <p className="flex justify-between gap-3">Date <span>{new Date(selectedOrder.createdAt).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' })}</span></p>
                {selectedOrder.customerName && <p className="flex justify-between gap-3">Client <span className="text-right">{selectedOrder.customerName}</span></p>}
              </div>
              <div className="ticket-section">
                <div className="mb-2 flex justify-between text-[10px] font-bold uppercase tracking-wider text-slate-600"><span>Article / Qté × P.U.</span><span>Montant</span></div>
                <ul className="space-y-2">
                  {selectedOrder.items.map((item, index) => (
                    <li key={index} className="flex break-inside-avoid justify-between gap-3">
                      <div><p className="font-semibold">{item.productName}</p>
                        <p className="text-slate-600">{item.quantity} × {formatMoney(item.price)}</p>
                      </div>
                      <strong className="shrink-0">{formatMoney(item.quantity * item.price)}</strong>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="ticket-section break-inside-avoid">
                <p className="flex justify-between">Sous-total <span>{formatMoney(selectedOrder.subtotal)}</span></p>
                {selectedOrder.discount > 0 && <p className="flex justify-between">Remise <span>−{formatMoney(selectedOrder.discount)}</span></p>}
                {selectedOrder.tax > 0 && <p className="flex justify-between">Taxes <span>{formatMoney(selectedOrder.tax)}</span></p>}
                {selectedOrder.deliveryFee > 0 && <p className="flex justify-between">Livraison <span>{formatMoney(selectedOrder.deliveryFee)}</span></p>}
                <p className="my-2 flex justify-between gap-2 text-base font-extrabold">TOTAL <span>{formatMoney(selectedOrder.total)}</span></p>
                <p className="flex justify-between gap-2">Paiement <span>{paymentMethodLabel(selectedOrder.paymentMethod)}</span></p>
                <p className="flex justify-between">Statut <strong>{{ paid: 'Payé', pending: 'En attente', failed: 'Échec', refunded: 'Remboursé' }[selectedOrder.paymentStatus]}</strong></p>
                <p className="ticket-section text-center font-medium">Merci de votre confiance !</p>
              </div>
            </article>
            <div className="flex shrink-0 gap-3 bg-slate-50 p-4 text-xs font-semibold print:hidden">
              <button autoFocus onClick={() => setIsInvoiceModalOpen(false)} className="rounded-lg border border-slate-300 bg-white px-4 py-2.5">Fermer</button>
              <button onClick={handlePrint} className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-slate-900 py-2.5 text-white">
                <Printer className="h-4 w-4" /> Imprimer
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
};
