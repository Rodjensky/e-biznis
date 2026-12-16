'use client';

import React, { useState } from 'react';
import { useBusiness } from '../../context/BusinessContext';
import { Customer } from '../../types';
import {
  Users,
  Search,
  Plus,
  Mail,
  Phone,
  MapPin,
  Tag,
  MessageSquare,
  Sparkles,
  ShoppingBag,
  Clock,
  X,
  Send,
  CheckCircle2,
  DollarSign
} from 'lucide-react';

export const CustomerCRM: React.FC = () => {
  const {
    business,
    customers,
    addCustomer,
    sendCustomerPromo,
    formatMoney
  } = useBusiness();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSegment, setSelectedSegment] = useState<string>('all');
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [isPromoModalOpen, setIsPromoModalOpen] = useState(false);
  const [promoMessage, setPromoMessage] = useState('Offre Spéciale : -10% sur nos articles avec le code PROMO10 !');
  const [promoChannel, setPromoChannel] = useState<'sms' | 'whatsapp' | 'email'>('whatsapp');
  const [isAddCustomerOpen, setIsAddCustomerOpen] = useState(false);

  // New customer form state
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('+509 ');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [commune, setCommune] = useState('Pétion-Ville');
  const [segment, setSegment] = useState<Customer['segment']>('new');

  const segments = [
    { id: 'all', label: 'Tous les Clients' },
    { id: 'vip', label: 'VIP' },
    { id: 'high-value', label: 'Gros Comptes B2B' },
    { id: 'frequent', label: 'Acheteurs Fréquents' },
    { id: 'new', label: 'Nouveaux' },
    { id: 'inactive', label: 'Inactifs à Relancer' },
  ];

  const filteredCustomers = customers.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.phone.includes(searchQuery) ||
      c.commune.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSegment = selectedSegment === 'all' || c.segment === selectedSegment;
    return matchesSearch && matchesSegment;
  });

  const handleSendPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedCustomer) {
      sendCustomerPromo(selectedCustomer.id, promoMessage, promoChannel);
      setIsPromoModalOpen(false);
    }
  };

  const handleAddCustomerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addCustomer({
      name,
      phone,
      email,
      address,
      commune,
      segment,
    });
    setIsAddCustomerOpen(false);
    setName('');
    setPhone('+509 ');
    setEmail('');
    setAddress('');
  };

  return (
    <div className="p-4 md:p-8 space-y-6 max-w-7xl mx-auto animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Clients & CRM
          </h1>
          <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Fichier client privé de {business.name} avec historique des dépenses et segmentation marketing.
          </p>
        </div>

        <button
          onClick={() => setIsAddCustomerOpen(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#D21034] hover:bg-[#b00d2b] text-white text-xs font-bold shadow-sm transition-all"
        >
          <Plus className="w-4 h-4" />
          Nouveau Client
        </button>
      </div>

      {/* Segments Pills & Search */}
      <div className="space-y-3">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 custom-scrollbar">
          {segments.map((seg) => (
            <button
              key={seg.id}
              onClick={() => setSelectedSegment(seg.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                selectedSegment === seg.id
                  ? 'bg-[#D21034] text-white shadow-sm'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
              }`}
            >
              {seg.label}
            </button>
          ))}
        </div>

        <div className="search-field flex items-center gap-2.5 px-3 py-2 bg-white dark:bg-slate-900 border text-xs w-full max-w-md">
          <Search className="w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Rechercher par nom, téléphone ou commune..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent text-slate-900 dark:text-white placeholder-slate-400 outline-none w-full"
          />
        </div>
      </div>

      {/* Customers Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="text-slate-400 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-850">
                <th className="py-3.5 px-4 font-semibold">Client</th>
                <th className="py-3.5 px-4 font-semibold">Coordonnées</th>
                <th className="py-3.5 px-4 font-semibold">Emplacement</th>
                <th className="py-3.5 px-4 font-semibold">Segment</th>
                <th className="py-3.5 px-4 font-semibold">Commandes</th>
                <th className="py-3.5 px-4 font-semibold">Dépenses Cumulées</th>
                <th className="py-3.5 px-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
              {filteredCustomers.map((cust) => {
                let segBadge = 'bg-slate-100 text-slate-700';
                if (cust.segment === 'vip') segBadge = 'bg-purple-50 text-purple-700 dark:bg-purple-950/40 dark:text-purple-300 font-extrabold';
                if (cust.segment === 'high-value') segBadge = 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300 font-bold';
                if (cust.segment === 'inactive') segBadge = 'bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300';
                if (cust.segment === 'frequent') segBadge = 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300';

                return (
                  <tr
                    key={cust.id}
                    onClick={() => setSelectedCustomer(cust)}
                    className="hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer transition-colors"
                  >
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold flex items-center justify-center text-xs flex-shrink-0 ring-1 ring-slate-200 dark:ring-slate-700">
                          {cust.name.substring(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <p className="font-bold text-slate-900 dark:text-white">{cust.name}</p>
                          <p className="text-[10px] text-slate-400">Dernier achat : {cust.lastPurchaseDate}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <p className="font-semibold text-slate-800 dark:text-slate-200">{cust.phone}</p>
                      {cust.email && <p className="text-[10px] text-slate-400">{cust.email}</p>}
                    </td>
                    <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300">
                      {cust.commune}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] uppercase ${segBadge}`}>
                        {cust.segment}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-slate-700 dark:text-slate-300">
                      {cust.ordersCount} achat(s)
                    </td>
                    <td className="py-3.5 px-4 font-extrabold text-slate-900 dark:text-white">
                      {formatMoney(cust.totalSpent)}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedCustomer(cust);
                          setIsPromoModalOpen(true);
                        }}
                        className="px-2.5 py-1 rounded-lg bg-[#D21034]/10 text-[#D21034] hover:bg-[#D21034] hover:text-white text-xs font-semibold transition-colors"
                      >
                        Envoyer Promo
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Customer Profile Details Drawer */}
      {selectedCustomer && !isPromoModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in"
          onClick={() => setSelectedCustomer(null)}
        >
          <div
            className="w-full max-w-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl p-6 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b pb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-rkhub-600 text-white font-bold flex items-center justify-center">
                  {selectedCustomer.name.substring(0, 2).toUpperCase()}
                </div>
                <div>
                  <h3 className="font-bold text-base text-slate-900 dark:text-white">{selectedCustomer.name}</h3>
                  <span className="text-[10px] font-bold uppercase text-rkhub-600 bg-rkhub-50 dark:bg-rkhub-950/40 px-2 py-0.5 rounded">
                    Segment {selectedCustomer.segment}
                  </span>
                </div>
              </div>
              <button onClick={() => setSelectedCustomer(null)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-850 space-y-1">
                <span className="text-slate-400 text-[10px] uppercase font-bold">Total Dépensé</span>
                <p className="text-base font-extrabold text-emerald-600">{formatMoney(selectedCustomer.totalSpent)}</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-850 space-y-1">
                <span className="text-slate-400 text-[10px] uppercase font-bold">Commandes Passées</span>
                <p className="text-base font-extrabold text-slate-900 dark:text-white">{selectedCustomer.ordersCount}</p>
              </div>
            </div>

            <div className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-500" />
                <span>{selectedCustomer.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-rose-500" />
                <span>{selectedCustomer.address}, {selectedCustomer.commune}</span>
              </div>
              {selectedCustomer.notes && (
                <div className="p-3 rounded-xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/40 text-amber-900 dark:text-amber-300">
                  <p className="font-bold text-[10px] uppercase mb-0.5">Notes Internes</p>
                  <p>{selectedCustomer.notes}</p>
                </div>
              )}
            </div>

            <div className="pt-3 border-t flex justify-end gap-2">
              <button
                onClick={() => setIsPromoModalOpen(true)}
                className="w-full py-2.5 rounded-xl bg-[#D21034] hover:bg-[#b00d2b] text-white font-bold text-xs"
              >
                Envoyer une Campagne Promo
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Send Promotion Modal */}
      {isPromoModalOpen && selectedCustomer && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in"
          onClick={() => setIsPromoModalOpen(false)}
        >
          <div
            className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-bold text-base text-slate-900 dark:text-white">
                Envoyer Promo à {selectedCustomer.name}
              </h3>
              <button onClick={() => setIsPromoModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSendPromo} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold mb-1">Canal d'envoi</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['whatsapp', 'sms', 'email'] as const).map((ch) => (
                    <button
                      key={ch}
                      type="button"
                      onClick={() => setPromoChannel(ch)}
                      className={`py-2 rounded-xl border text-center font-bold capitalize ${
                        promoChannel === ch
                          ? 'bg-[#D21034] text-white border-[#D21034]'
                          : 'bg-slate-50 dark:bg-slate-800 text-slate-500 border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      {ch}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1">Message promotionnel</label>
                <textarea
                  rows={4}
                  value={promoMessage}
                  onChange={(e) => setPromoMessage(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none resize-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsPromoModalOpen(false)}
                  className="px-3 py-2 rounded-xl border text-slate-600"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  Transmettre l'offre
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Customer Modal */}
      {isAddCustomerOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in"
          onClick={() => setIsAddCustomerOpen(false)}
        >
          <div
            className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-bold text-base text-slate-900 dark:text-white">Créer une Fiche Client</h3>
              <button onClick={() => setIsAddCustomerOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddCustomerSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold mb-1">Nom complet</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex: Valerio Canez S.A."
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Téléphone</label>
                <input
                  type="text"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Commune</label>
                <select
                  value={commune}
                  onChange={(e) => setCommune(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border outline-none"
                >
                  <option>Pétion-Ville</option>
                  <option>Delmas</option>
                  <option>Port-au-Prince</option>
                  <option>Cap-Haïtien</option>
                  <option>Tabarre</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold mb-1">Segment</label>
                <select
                  value={segment}
                  onChange={(e) => setSegment(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border outline-none"
                >
                  <option value="new">Nouveau</option>
                  <option value="frequent">Fréquent</option>
                  <option value="vip">VIP</option>
                  <option value="high-value">Gros Compte B2B</option>
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddCustomerOpen(false)}
                  className="px-3 py-2 rounded-xl border text-slate-600"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#D21034] hover:bg-[#b00d2b] text-white font-bold"
                >
                  Enregistrer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
