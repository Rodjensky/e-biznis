'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { useBusiness } from '../../context/BusinessContext';
import {
  mockDiscoveryBusinesses,
  businessProfileToDiscovery,
  DiscoveryBusiness,
  DiscoveryProduct,
  HAITI_DEPARTMENTS
} from '../../data/discoveryData';
import {
  Search,
  MapPin,
  BadgeCheck,
  Star,
  Check,
  X,
  Phone,
  SlidersHorizontal,
  RotateCcw,
  ShoppingBag,
  ArrowRight,
  ShieldCheck,
  DollarSign
  ,ExternalLink
} from 'lucide-react';
import { WhatsAppIcon } from '../common/WhatsAppIcon';

export const ProductsMarketplace: React.FC = () => {
  const { formatMoney, setAppMode, business, products, websiteConfig } = useBusiness();

  const [dbBusinesses, setDbBusinesses] = useState<DiscoveryBusiness[]>([]);

  useEffect(() => {
    fetch('/api/discovery')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setDbBusinesses(data);
        }
      })
      .catch(() => undefined);
  }, []);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedDepartment, setSelectedDepartment] = useState<string>('all');
  const [maxPrice, setMaxPrice] = useState<number | null>(null);
  const [selectedProductItem, setSelectedProductItem] = useState<{
    product: DiscoveryProduct;
    business: DiscoveryBusiness;
  } | null>(null);
  const onlyInStock = true;

  // Flatten all products across registered businesses
  const allProductsList = useMemo(() => {
    const list: { product: DiscoveryProduct; business: DiscoveryBusiness }[] = [];
    dbBusinesses.forEach((b) => {
      b.topProducts?.forEach((p) => {
        list.push({ product: p, business: b });
      });
    });
    return list;
  }, [dbBusinesses]);

  // Filter products
  const filteredProducts = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();

    return allProductsList.filter(({ product: p, business: b }) => {
      const matchesKeyword =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        b.name.toLowerCase().includes(q) ||
        b.commune.toLowerCase().includes(q) ||
        b.department.toLowerCase().includes(q);

      const matchesCategory =
        selectedCategory === 'all' ||
        p.category.toLowerCase().includes(selectedCategory.toLowerCase()) ||
        b.category.toLowerCase().includes(selectedCategory.toLowerCase());

      const matchesDepartment =
        selectedDepartment === 'all' || b.department === selectedDepartment;

      const matchesPrice = !maxPrice || p.price <= maxPrice;
      const matchesStock = !onlyInStock || p.inStock;
      return matchesKeyword && matchesCategory && matchesDepartment && matchesPrice && matchesStock;
    });
  }, [allProductsList, searchQuery, selectedCategory, selectedDepartment, maxPrice, onlyInStock]);

  const categoriesList = [
    { id: 'all', label: 'Tous les rayons' },
    { id: 'Ordinateurs', label: 'Ordinateurs & Portables' },
    { id: 'Télécoms', label: 'Starlink & Réseaux' },
    { id: 'Smartphones', label: 'Smartphones & Tablettes' },
    { id: 'Énergie', label: 'Énergie Solaire & Batteries' },
    { id: 'Alimentation', label: 'Alimentation & Provisions' },
    { id: 'Imprimerie', label: 'Imprimerie & Graphisme' },
    { id: 'Musique', label: 'Musique & Sonorisation' },
    { id: 'Matériaux', label: 'Quincaillerie & Matériaux' },
    { id: 'Artisanat', label: 'Artisanat & Décoration' },
  ];

  const handleOrderWhatsApp = (product: DiscoveryProduct, business: DiscoveryBusiness) => {
    const message = `Bonjour ${business.name},\nJe souhaite commander l'article : *${product.name}* au prix de ${formatMoney(product.price)}.\nEst-il disponible en stock ?\n\nVia RKHUB Haïti.`;
    const encoded = encodeURIComponent(message);
    const waUrl = `https://wa.me/${business.whatsapp.replace(/[^0-9]/g, '')}?text=${encoded}`;
    window.open(waUrl, '_blank');
  };

  const productSiteUrl = (product: DiscoveryProduct, seller: DiscoveryBusiness) =>
    `/site/${encodeURIComponent(seller.slug)}/boutique?product=${encodeURIComponent(product.id)}`;

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans pb-24 select-none">
      {/* Header */}
      <section className="bg-white border-b border-slate-200 py-10 px-4 md:px-8">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <h1 className="text-2xl md:text-4xl font-black tracking-tight text-slate-900 uppercase">
            NOS PRODUITS & ARTICLES DISPONIBLES EN HAÏTI
          </h1>

          {/* Search bar */}
          <div className="max-w-2xl mx-auto pt-2">
            <div className="search-field flex items-center bg-slate-50 border border-slate-200 focus-within:bg-white p-1.5">
              <div className="pl-3.5 pr-2 text-slate-400">
                <Search className="w-4 h-4" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher un produit (ex: Starlink, HP Core i7, Panneau 550W, Ciment...)"
                className="w-full bg-transparent text-xs sm:text-sm font-medium text-slate-900 placeholder:text-slate-400 outline-none py-1.5"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="p-1.5 text-slate-400 hover:text-slate-700 mr-2"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Categories Pills */}
          <div className="flex items-center justify-center gap-2 flex-wrap pt-2">
            {categoriesList.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-[#D21034] text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-8">
        {/* Top Controls Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 mb-6">
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-sm text-slate-900">
              Articles trouvés ({filteredProducts.length})
            </span>
          </div>

          {/* Department Filter */}
          <div className="flex items-center gap-2 text-xs">
            <span className="font-bold text-slate-500">Département :</span>
            <select
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value)}
              className="px-3.5 py-1.5 rounded-xl bg-white border border-slate-200 text-slate-900 font-bold outline-none shadow-xs"
            >
              <option value="all">Tous les 10 départements</option>
              {HAITI_DEPARTMENTS.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Grid of Products */}
        {filteredProducts.length === 0 ? (
          <div className="p-12 text-center bg-white rounded-2xl border border-slate-200 space-y-3">
            <Search className="w-8 h-8 text-slate-300 mx-auto" />
            <h3 className="font-bold text-slate-800 text-sm">Aucun produit ne correspond à votre sélection</h3>
            <p className="text-xs text-slate-400">Essayez de modifier votre recherche ou de choisir un autre rayon.</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
                setSelectedDepartment('all');
                setMaxPrice(null);
              }}
              className="px-4 py-2 rounded-xl bg-[#D21034] text-white text-xs font-bold shadow-xs hover:bg-[#b00d2b] transition-colors"
            >
              Afficher tous les articles
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {filteredProducts.map(({ product: p, business: b }) => (
              <div
                key={p.id}
                className="bg-white rounded-2xl border border-slate-200/90 hover:border-[#00209F]/60 shadow-xs hover:shadow-md transition-all duration-200 overflow-hidden flex flex-col justify-between group"
              >
                {/* Product Image */}
                <div className="relative flex h-44 w-full items-center justify-center overflow-hidden bg-slate-100 p-2">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = 'none';
                    }}
                  />
                  <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-white/95 backdrop-blur-xs text-[10px] font-black text-slate-800 uppercase shadow-xs">
                    {p.brand}
                  </span>
                  {!p.inStock && (
                    <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-md bg-amber-500 text-white text-[10px] font-black uppercase shadow-xs">
                      Sur commande
                    </span>
                  )}
                </div>

                {/* Body Content */}
                <div className="p-4 space-y-2.5 flex-1 flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <h3 className="font-bold text-xs text-slate-900 group-hover:text-[#00209F] transition-colors line-clamp-2 leading-snug">
                      {p.name}
                    </h3>

                    <div className="flex items-center gap-1 text-[11px] text-slate-500">
                      <span className="font-medium truncate">{b.name}</span>
                      <span>•</span>
                      <span className="truncate">{b.commune}</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                    <div>
                      <span className="font-black text-sm text-slate-900 block">
                        {formatMoney(p.price)}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <a
                        href={productSiteUrl(p, b)}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-lg bg-[#00209F] px-2.5 py-1.5 text-[11px] font-bold text-white transition-colors hover:bg-blue-900"
                        title="Voir ce produit sur le site de l'entreprise"
                      >
                        <ExternalLink className="w-3 h-3" />
                        Voir le site
                      </a>
                      <button
                        onClick={() => setSelectedProductItem({ product: p, business: b })}
                        className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-[11px] transition-colors"
                      >
                        Détails
                      </button>

                      <button
                        onClick={() => handleOrderWhatsApp(p, b)}
                        className="p-1 rounded-lg text-[#25D366] hover:text-[#1DA851] hover:bg-emerald-50 transition-all hover:scale-105 flex items-center justify-center cursor-pointer"
                        title={p.inStock ? 'Commander sur WhatsApp' : 'Demander la disponibilité sur WhatsApp'}
                      >
                        <WhatsAppIcon className="w-6 h-6" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* PRODUCT DETAILS MODAL */}
      {selectedProductItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-fade-in select-none"
          onClick={() => setSelectedProductItem(null)}
        >
          <div
            className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden text-slate-900 space-y-4 p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-extrabold uppercase text-[#00209F] tracking-wider">
                  {selectedProductItem.product.brand} • {selectedProductItem.product.category}
                </span>
                <h3 className="text-base font-black text-slate-900 mt-1">
                  {selectedProductItem.product.name}
                </h3>
              </div>
              <button
                onClick={() => setSelectedProductItem(null)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Product Image */}
            <div className="h-52 w-full bg-slate-100 rounded-2xl overflow-hidden">
              <img
                src={selectedProductItem.product.image}
                alt={selectedProductItem.product.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Price & Provider */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-slate-500 font-bold uppercase block">Prix de vente</span>
                <span className="text-lg font-black text-[#00209F]">
                  {formatMoney(selectedProductItem.product.price)}
                </span>
              </div>

              <div className="text-right">
                <span className="text-[10px] text-slate-500 font-bold uppercase block">Fournisseur officiel</span>
                <span className="font-bold text-xs text-slate-900 flex items-center justify-end gap-1">
                  {selectedProductItem.business.name}
                  {selectedProductItem.business.isVerified && (
                    <BadgeCheck className="w-3.5 h-3.5 text-emerald-600" />
                  )}
                </span>
                <span className="text-[11px] text-slate-500">
                  {selectedProductItem.business.commune}, Dép. {selectedProductItem.business.department}
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-2 flex items-center gap-3">
              <button
                onClick={() => handleOrderWhatsApp(selectedProductItem.product, selectedProductItem.business)}
                className="flex-1 py-3 px-4 rounded-xl bg-[#25D366] hover:bg-[#1DA851] text-white font-extrabold text-xs shadow-md shadow-emerald-600/20 flex items-center justify-center gap-2 active:scale-95 transition-all cursor-pointer"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Commander sur WhatsApp</span>
              </button>

              <a
                href={`tel:${selectedProductItem.business.phone}`}
                className="py-3 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs flex items-center gap-1.5 transition-colors"
              >
                <Phone className="w-4 h-4 text-slate-600" />
                <span>Appeler</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
