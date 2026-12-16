'use client';

import React, { useState } from 'react';
import { useBusiness } from '../../context/BusinessContext';
import {
  Store,
  Search,
  BadgeCheck,
  ShieldCheck,
  Star,
  MapPin,
  Tag,
  Filter,
  ShoppingCart,
  ExternalLink,
  ChevronRight
} from 'lucide-react';

export const MarketplacePortal: React.FC = () => {
  const { products, business, formatMoney, setActiveTab, websiteConfig } = useBusiness();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCat, setSelectedCat] = useState('all');

  const categories = [
    { id: 'all', label: 'Toutes les catégories' },
    { id: 'tech', label: 'Technologie & Électronique' },
    { id: 'solar', label: 'Énergie & Solaire' },
    { id: 'fashion', label: 'Mode & Habillement' },
    { id: 'food', label: 'Restaurants & Alimentation' },
    { id: 'beauty', label: 'Beauté & Santé' },
    { id: 'services', label: 'Services Professionnels' },
  ];

  const marketplaceBusinesses = [
    {
      name: business.name,
      category: business.category,
      commune: business.commune || 'Pétion-Ville',
      rating: '5.0',
      reviewsCount: 1,
      score: business.communityScore || 950,
      isVerified: business.isVerified ?? true,
      logo: business.logo,
      productsCount: products.length,
    },
  ];

  return (
    <div className="p-4 md:p-8 space-y-8 max-w-7xl mx-auto animate-fade-in">
      {/* Marketplace Hero Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-navy-950 via-slate-900 to-rkhub-950 text-white p-8 md:p-12 border border-slate-800 shadow-2xl relative overflow-hidden">
        <div className="max-w-2xl space-y-4 relative z-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <ShieldCheck className="w-4 h-4" /> Réseau National d'Entreprises Vérifiées Haïti
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">
            Marketplace RKHUB Haïti
          </h1>
          <p className="text-sm md:text-base text-slate-300">
            Achetez en toute confiance auprès d'entreprises certifiées à Port-au-Prince, Delmas, Pétion-Ville et Cap-Haïtien avec règlement sécurisé par MonCash, NatCash et Carte.
          </p>

          {/* Search Bar */}
          <div className="pt-2">
            <div className="search-field flex items-center gap-3 p-2 bg-white dark:bg-slate-900 border border-slate-200 max-w-xl text-xs">
              <Search className="w-5 h-5 text-slate-400 ml-2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher une entreprise vérifiée ou un produit..."
                className="bg-transparent text-slate-900 dark:text-white placeholder-slate-400 outline-none flex-1"
              />
              <button className="px-5 py-2.5 rounded-xl bg-[#D21034] hover:bg-[#b00d2b] text-white font-bold transition-colors">
                Rechercher
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Haitian Businesses */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Entreprises RKHUB Vérifiées</h2>
            <p className="text-xs text-slate-400">Entreprises ayant validé leur identité et charte de conformité</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {marketplaceBusinesses.map((biz, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-card flex flex-col justify-between space-y-4 hover:border-rkhub-500/50 transition-all"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <img src={biz.logo} alt={biz.name} className="w-12 h-12 rounded-xl object-cover ring-2 ring-slate-100 dark:ring-slate-800" />
                  <div className="text-right">
                    <span className="text-[10px] font-bold uppercase text-slate-400">Score RKHUB</span>
                    <p className="font-extrabold text-sm text-cyan-600 dark:text-cyan-400">{biz.score} / 1000</p>
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-bold text-sm text-slate-900 dark:text-white">{biz.name}</h3>
                    {biz.isVerified && <BadgeCheck className="w-4 h-4 text-cyan-500 flex-shrink-0" />}
                  </div>
                  <p className="text-xs text-slate-500">{biz.category}</p>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400 pt-1 border-t border-slate-100 dark:border-slate-800">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-rose-500" /> {biz.commune}
                  </span>
                  <span className="flex items-center gap-1 text-amber-500 font-bold">
                    <Star className="w-3.5 h-3.5 fill-amber-400" /> {biz.rating} ({biz.reviewsCount})
                  </span>
                </div>
              </div>

              {websiteConfig.published ? (
                <button
                  onClick={() => setActiveTab('website')}
                  className="w-full py-2 rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-[#D21034] hover:text-white text-slate-700 dark:text-slate-200 text-xs font-semibold transition-colors flex items-center justify-center gap-1.5"
                >
                  Visiter la Boutique <ChevronRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <div className="w-full py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 text-slate-400 text-[11px] font-medium text-center">
                  Site en cours de préparation
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Live Marketplace Products Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Dernières Offres en Direct</h2>
            <p className="text-xs text-slate-400">Produits disponibles avec livraison immédiate en Haïti</p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.map((p) => (
            <div
              key={p.id}
              className="bg-white dark:bg-slate-900 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-card flex flex-col justify-between"
            >
              <div>
                <img src={p.images[0]} alt={p.name} className="w-full h-36 object-cover rounded-xl mb-3" />
                <span className="text-[10px] font-bold text-rkhub-600 dark:text-rkhub-400 uppercase tracking-wider">{p.category}</span>
                <h4 className="font-bold text-xs text-slate-900 dark:text-white line-clamp-1 mt-0.5">{p.name}</h4>
                <p className="text-[11px] text-slate-400 line-clamp-2 mt-1">{p.description}</p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <div>
                  <p className="text-[10px] text-slate-400">Prix public</p>
                  <span className="font-extrabold text-sm text-slate-900 dark:text-white">
                    {formatMoney(p.salePrice || p.price)}
                  </span>
                </div>
                <button
                  onClick={() => setActiveTab('pos')}
                  className="px-3 py-1.5 rounded-xl bg-[#D21034] hover:bg-[#b00d2b] text-white text-xs font-bold transition-colors"
                >
                  Acheter
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
