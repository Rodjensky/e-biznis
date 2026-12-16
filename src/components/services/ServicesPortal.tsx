'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { useBusiness } from '../../context/BusinessContext';
import {
  mockDiscoveryBusinesses,
  businessProfileToDiscovery,
  DiscoveryBusiness,
  HAITI_DEPARTMENTS,
  HAITI_BUSINESS_CATEGORIES
} from '../../data/discoveryData';
import {
  Building2,
  Search,
  MapPin,
  MessageSquare,
  Phone,
  BadgeCheck,
  Star,
  Check,
  X,
  Clock,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  SlidersHorizontal,
  RotateCcw,
  Sparkles,
  ArrowRight,
  ExternalLink,
  Globe,
  Plus
} from 'lucide-react';
import { WhatsAppIcon } from '../common/WhatsAppIcon';

export const ServicesPortal: React.FC = () => {
  const {
    formatMoney,
    selectedDepartmentFilter,
    setSelectedDepartmentFilter,
    business,
    products,
    websiteConfig,
    setAppMode,
    setActiveTab,
    switchBusiness
  } = useBusiness();

  const [dbBusinesses, setDbBusinesses] = useState<DiscoveryBusiness[]>([]);
  const [isLoadingBusinesses, setIsLoadingBusinesses] = useState(true);
  const [businessesLoadError, setBusinessesLoadError] = useState(false);
  const [reloadBusinessesKey, setReloadBusinessesKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setIsLoadingBusinesses(true);
    fetch('/api/discovery', { cache: 'no-store', signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error('Discovery request failed');
        return res.json();
      })
      .then((data) => {
        if (!Array.isArray(data)) throw new Error('Invalid discovery response');
        setDbBusinesses(data);
        setBusinessesLoadError(false);
      })
      .catch((error) => {
        if (error.name !== 'AbortError') setBusinessesLoadError(true);
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoadingBusinesses(false);
      });
    return () => controller.abort();
  }, [reloadBusinessesKey]);

  const discoveryBusinesses = useMemo(() => {
    return dbBusinesses;
  }, [dbBusinesses]);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDepartments, setSelectedDepartments] = useState<string[]>(
    selectedDepartmentFilter && selectedDepartmentFilter !== 'all' ? [selectedDepartmentFilter] : []
  );
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [onlyVerified, setOnlyVerified] = useState(false);
  const [sortBy, setSortBy] = useState<'recommended' | 'rating' | 'name'>('recommended');
  const [selectedBusiness, setSelectedBusiness] = useState<DiscoveryBusiness | null>(null);

  // Synchronize department filter when arriving with a selected department
  useEffect(() => {
    if (selectedDepartmentFilter && selectedDepartmentFilter !== 'all') {
      setSelectedDepartments([selectedDepartmentFilter]);
    } else if (selectedDepartmentFilter === 'all') {
      setSelectedDepartments([]);
    }
  }, [selectedDepartmentFilter]);

  // Accordion toggle states
  const [isIndustryOpen, setIsIndustryOpen] = useState(true);
  const [isLocationOpen, setIsLocationOpen] = useState(true);
  const [isSizeOpen, setIsSizeOpen] = useState(true);

  // Quote modal
  const [quoteModalService, setQuoteModalService] = useState<{
    business: DiscoveryBusiness;
    service: DiscoveryBusiness['services'][0];
  } | null>(null);

  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('+509 ');
  const [clientDate, setClientDate] = useState('');
  const [clientNotes, setClientNotes] = useState('');
  const [isQuoteSent, setIsQuoteSent] = useState(false);



  // Filter & Sort businesses
  const filteredBusinesses = useMemo(() => {
    const normalize = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
    const q = normalize(searchQuery);

    return discoveryBusinesses
      .filter((b) => {
        // Keyword Search
        const matchesQuery =
          !q ||
          normalize(b.name).includes(q) ||
          normalize(b.category).includes(q) ||
          normalize(b.description).includes(q) ||
          normalize(b.commune).includes(q) ||
          normalize(b.department).includes(q) ||
          b.tags?.some((t) => normalize(t).includes(q)) ||
          b.subcategories?.some((sub) => normalize(sub).includes(q));

        // Department Filter (10 departments)
        const matchesDepartment =
          selectedDepartments.length === 0 || selectedDepartments.includes(b.department);

        // Category Filter
        const matchesCategory =
          selectedCategories.length === 0 ||
          selectedCategories.some((cat) => normalize(b.category).includes(normalize(cat)) || b.subcategories?.some((sub) => normalize(sub).includes(normalize(cat))));

        // Size Filter
        const matchesSize =
          selectedSizes.length === 0 || (b.size && selectedSizes.includes(b.size));

        // Verified filter
        const matchesVerified = !onlyVerified || b.isVerified;

        return matchesQuery && matchesDepartment && matchesCategory && matchesSize && matchesVerified;
      })
      .sort((a, b) => {
        if (sortBy === 'rating') return b.rating - a.rating;
        if (sortBy === 'name') return a.name.localeCompare(b.name);
        return b.score - a.score;
      });
  }, [discoveryBusinesses, searchQuery, selectedDepartments, selectedCategories, selectedSizes, onlyVerified, sortBy]);

  const toggleDepartment = (dept: string) => {
    setSelectedDepartments((prev) =>
      prev.includes(dept) ? prev.filter((d) => d !== dept) : [...prev, dept]
    );
  };

  const toggleCategory = (cat: string) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const toggleSize = (size: string) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const resetAllFilters = () => {
    setSearchQuery('');
    setSelectedDepartments([]);
    setSelectedCategories([]);
    setSelectedSizes([]);
    setOnlyVerified(false);
    setSortBy('recommended');
    setSelectedDepartmentFilter('all');
  };

  const totalActiveFiltersCount =
    (searchQuery ? 1 : 0) +
    selectedDepartments.length +
    selectedCategories.length +
    selectedSizes.length +
    (onlyVerified ? 1 : 0);

  const handleSendQuote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quoteModalService) return;

    const message = `Bonjour ${quoteModalService.business.name},\nJe souhaite demander un devis pour votre service : *${quoteModalService.service.name}* (À partir de ${formatMoney(quoteModalService.service.priceStartingAt)}).\n\nNom: ${clientName || 'Client'}\nTéléphone: ${clientPhone}\nDate souhaitée: ${clientDate || 'Dès que possible'}\nDétails: ${clientNotes || 'Veuillez me recontacter pour les détails.'}\n\nVia RKHUB Haïti.`;
    const encoded = encodeURIComponent(message);
    const waUrl = `https://wa.me/${quoteModalService.business.whatsapp.replace(/[^0-9]/g, '')}?text=${encoded}`;

    window.open(waUrl, '_blank');
    setIsQuoteSent(true);
    setTimeout(() => {
      setIsQuoteSent(false);
      setQuoteModalService(null);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans pb-24 select-none">
      {/* Top Header Section */}
      <section className="bg-white border-b border-slate-200 py-10 px-4 md:px-8">
        <div className="max-w-7xl mx-auto space-y-4">
          <div className="text-center space-y-2">
            <h1 className="text-2xl md:text-4xl font-black tracking-tight text-slate-900 uppercase">
              NOS ENTREPRISES EN HAÏTI
            </h1>
          </div>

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
                placeholder="Rechercher par nom, activité, commune (ex: Starlink, Énergie Solaire, Cap-Haïtien...)"
                aria-label="Rechercher une entreprise, une activité ou une commune"
                className="w-full bg-transparent text-xs sm:text-sm font-medium text-slate-900 placeholder:text-slate-400 outline-none py-1.5"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  type="button"
                  aria-label="Effacer la recherche"
                  className="p-1.5 text-slate-400 hover:text-slate-700 mr-2"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Main Container: Left Sidebar Filters + Right Grid */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-8">
        {/* Top Control Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 mb-6">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-3.5 py-1.5 rounded-xl bg-[#D21034] text-white text-xs font-black">
              {isLoadingBusinesses
                ? 'Recherche en cours…'
                : businessesLoadError
                  ? 'Entreprises indisponibles'
                  : `Toutes les entreprises (${filteredBusinesses.length})`}
            </span>

            {totalActiveFiltersCount > 0 && (
              <button
                onClick={resetAllFilters}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Réinitialiser ({totalActiveFiltersCount})</span>
              </button>
            )}

            {/* Quick Department Active Tags */}
            {selectedDepartments.map((dept) => (
              <span
                key={dept}
                onClick={() => toggleDepartment(dept)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#D21034]/10 text-[#D21034] text-xs font-bold cursor-pointer hover:bg-[#D21034]/20 transition-colors"
              >
                <span>Dép. {dept}</span>
                <X className="w-3 h-3" />
              </span>
            ))}
          </div>

          {/* Right Action: Sort */}
          <div className="flex items-center gap-3">
            {/* Sort Dropdown */}
            <div className="flex items-center gap-2 text-xs">
              <span className="font-bold text-slate-500 hidden sm:inline">Trier par :</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                aria-label="Trier les entreprises"
                className="px-3.5 py-1.5 rounded-xl bg-white border border-slate-200 text-slate-900 font-bold outline-none"
              >
                <option value="recommended">Recommandé</option>
                <option value="rating">Mieux notés ⭐</option>
                <option value="name">Nom (A-Z)</option>
              </select>
            </div>
          </div>
        </div>

        {/* 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
          {/* LEFT SIDEBAR FILTERS (w-full / col-span-1) */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <span className="font-extrabold text-sm text-slate-900 flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-[#00209F]" />
                <span>Filtres</span>
              </span>
              {totalActiveFiltersCount > 0 && (
                <button
                  onClick={resetAllFilters}
                  className="text-[11px] font-bold text-[#00209F] hover:underline"
                >
                  Effacer
                </button>
              )}
            </div>

            {/* 1. SECTEUR D'ACTIVITÉ (INDUSTRY) */}
            <div className="space-y-3">
              <button
                onClick={() => setIsIndustryOpen(!isIndustryOpen)}
                className="w-full flex items-center justify-between font-bold text-xs text-slate-900 hover:text-[#00209F]"
              >
                <span>Secteur d'Activité</span>
                {isIndustryOpen ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
              </button>

              {isIndustryOpen && (
                <div className="space-y-2 pt-1 text-xs text-slate-700 max-h-48 overflow-y-auto pr-1">
                  {HAITI_BUSINESS_CATEGORIES.map((cat) => {
                    const isChecked = selectedCategories.includes(cat);
                    return (
                      <label
                        key={cat}
                        className="flex items-center gap-2.5 cursor-pointer hover:text-slate-900 select-none py-0.5"
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleCategory(cat)}
                          className="w-4 h-4 rounded text-[#00209F] focus:ring-0 cursor-pointer accent-[#00209F]"
                        />
                        <span className={`text-xs ${isChecked ? 'font-bold text-[#00209F]' : 'font-medium'}`}>
                          {cat}
                        </span>
                      </label>
                    );
                  })}
                </div>
              )}
            </div>

            {/* 2. DÉPARTEMENTS D'HAÏTI (LOCATION - 10 DÉPARTEMENTS) */}
            <div className="space-y-3 pt-4 border-t border-slate-100">
              <button
                onClick={() => setIsLocationOpen(!isLocationOpen)}
                className="w-full flex items-center justify-between font-bold text-xs text-slate-900 hover:text-[#00209F]"
              >
                <div className="flex items-center gap-1.5">
                  <span>Départements d'Haïti</span>
                  <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-blue-100 text-[#00209F] font-black">
                    10
                  </span>
                </div>
                {isLocationOpen ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
              </button>

              {isLocationOpen && (
                <div className="space-y-2 pt-1 text-xs text-slate-700 max-h-56 overflow-y-auto pr-1">
                  {HAITI_DEPARTMENTS.map((dept) => {
                    const isChecked = selectedDepartments.includes(dept);
                    return (
                      <label
                        key={dept}
                        className="flex items-center gap-2.5 cursor-pointer hover:text-slate-900 select-none py-0.5"
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleDepartment(dept)}
                          className="w-4 h-4 rounded text-[#00209F] focus:ring-0 cursor-pointer accent-[#00209F]"
                        />
                        <span className={`text-xs ${isChecked ? 'font-bold text-[#00209F]' : 'font-medium'}`}>
                          {dept}
                        </span>
                      </label>
                    );
                  })}
                </div>
              )}
            </div>

            {/* 3. TAILLE D'ENTREPRISE (SIZE) */}
            <div className="space-y-3 pt-4 border-t border-slate-100">
              <button
                onClick={() => setIsSizeOpen(!isSizeOpen)}
                className="w-full flex items-center justify-between font-bold text-xs text-slate-900 hover:text-[#00209F]"
              >
                <span>Taille de l'entreprise</span>
                {isSizeOpen ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
              </button>

              {isSizeOpen && (
                <div className="space-y-2 pt-1 text-xs text-slate-700">
                  {['PME', 'Établie', 'Grande Entreprise', 'Artisan'].map((sz) => {
                    const isChecked = selectedSizes.includes(sz);
                    return (
                      <label
                        key={sz}
                        className="flex items-center gap-2.5 cursor-pointer hover:text-slate-900 select-none py-0.5"
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleSize(sz)}
                          className="w-4 h-4 rounded text-[#00209F] focus:ring-0 cursor-pointer accent-[#00209F]"
                        />
                        <span className={`text-xs ${isChecked ? 'font-bold text-[#00209F]' : 'font-medium'}`}>
                          {sz}
                        </span>
                      </label>
                    );
                  })}
                </div>
              )}
            </div>

            {/* 4. VÉRIFICATION */}
            <div className="pt-4 border-t border-slate-100">
              <label className="flex items-center gap-2.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={onlyVerified}
                  onChange={(e) => setOnlyVerified(e.target.checked)}
                  className="w-4 h-4 rounded text-[#00209F] focus:ring-0 cursor-pointer accent-[#00209F]"
                />
                <span className={`text-xs ${onlyVerified ? 'font-bold text-[#00209F]' : 'font-medium text-slate-700'}`}>
                  Vérifié RKHUB uniquement
                </span>
              </label>
            </div>
          </div>

          {/* RIGHT GRID OF BUSINESS CARDS (col-span-3) */}
          <div className="lg:col-span-3 min-w-0">
            {isLoadingBusinesses ? (
              <div className="p-12 text-center bg-white rounded-2xl border border-slate-200 space-y-3" aria-live="polite">
                <p className="text-sm text-slate-500">Chargement des entreprises...</p>
              </div>
            ) : filteredBusinesses.length === 0 ? (
              <div className="p-12 text-center bg-white rounded-2xl border border-slate-200 space-y-3">
                <Search className="w-8 h-8 text-slate-300 mx-auto" />
                {businessesLoadError && (
                  <div className="space-y-2">
                    <p className="text-xs text-rose-600">La connexion à l’annuaire a échoué. Les fiches ne sont pas supprimées.</p>
                    <button onClick={() => setReloadBusinessesKey((value) => value + 1)} className="rounded-xl bg-slate-100 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-200">Réessayer</button>
                  </div>
                )}
                <h3 className="font-bold text-slate-800 text-sm">{businessesLoadError ? 'Erreur de chargement des entreprises' : 'Aucune entreprise trouv\u00e9e'}</h3>
                <div className="flex items-center justify-center gap-2 pt-2 flex-wrap">
                  <button
                    onClick={resetAllFilters}
                    className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors"
                  >
                    Effacer les filtres
                  </button>
                  <button
                    onClick={() => {
                      setAppMode('business');
                      setActiveTab('onboarding');
                    }}
                    className="px-4 py-2 rounded-xl bg-[#D21034] text-white text-xs font-bold shadow-xs hover:bg-[#b00d2b] transition-colors inline-flex items-center gap-1.5"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Créer une entreprise</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5" aria-live="polite">
                {filteredBusinesses.map((b) => (
                  <div
                    key={b.id}
                    className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-200 p-5 flex flex-col justify-between space-y-4 group"
                  >
                    {/* Card Top: Logo & Title Info */}
                    <div className="space-y-3">
                      <div className="flex items-start gap-3.5">
                        {/* Logo Monogram */}
                        <div className="w-12 h-12 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center overflow-hidden flex-shrink-0 relative">
                          {b.logo ? (
                            <img
                              src={b.logo}
                              alt={b.name}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                (e.target as HTMLElement).style.display = 'none';
                                const parent = (e.target as HTMLElement).parentElement;
                                if (parent) {
                                  const fallback = parent.querySelector('.fallback-initials');
                                  if (fallback) fallback.classList.remove('hidden');
                                }
                              }}
                            />
                          ) : null}
                          <span className={`font-black text-slate-700 text-sm uppercase select-none ${b.logo ? 'hidden fallback-initials' : ''}`}>
                            {b.name.slice(0, 2)}
                          </span>
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5">
                            <h3 className="font-bold text-sm text-slate-900 group-hover:text-[#00209F] transition-colors truncate">
                              {b.name}
                            </h3>
                          </div>
                          <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                            {b.tagline || b.category}
                          </p>
                        </div>
                      </div>

                      {/* Tag Row */}
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {(b.tags || [b.category.split('&')[0]]).slice(0, 3).map((tag, idx) => (
                          <span
                            key={idx}
                            className="px-2.5 py-0.5 rounded-lg bg-slate-100 text-slate-700 text-[11px] font-medium"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Card Bottom: Location & View Profile/Website Button */}
                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1 text-[11px] font-medium text-slate-600 truncate min-w-0">
                        <MapPin className="w-3.5 h-3.5 text-slate-700 flex-shrink-0" />
                        <span className="truncate">{b.commune}, {b.department}</span>
                      </div>

                      {b.website && b.website.trim() !== '' ? (
                        <a
                          href={`/store/${b.slug || 'mon-entreprise'}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="px-3.5 py-1.5 rounded-xl bg-[#D21034] hover:bg-[#b00d2b] text-white font-bold text-xs shadow-xs flex items-center gap-1.5 transition-all"
                        >
                          <Globe className="w-3.5 h-3.5" />
                          <span>Voir Website</span>
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedBusiness(b);
                          }}
                          className="px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs shadow-xs flex items-center gap-1.5 transition-all"
                        >
                          <Phone className="w-3.5 h-3.5 text-slate-500" />
                          <span>Contacter</span>
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* FULL BUSINESS PROFILE MODAL ("VOIR PROFIL") */}
      {selectedBusiness && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/70 backdrop-blur-xs animate-fade-in select-none"
          onClick={() => setSelectedBusiness(null)}
        >
          <div
            className="w-full max-w-3xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden max-h-[90vh] flex flex-col text-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="relative h-36 sm:h-44 w-full bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 overflow-hidden flex-shrink-0 p-6 flex flex-col justify-between">
              <button
                onClick={() => setSelectedBusiness(null)}
                className="self-end p-2 rounded-full bg-black/40 hover:bg-black/70 text-white backdrop-blur-md transition-colors"
                title="Fermer"
              >
                <X className="w-5 h-5" />
              </button>

              <div>
                <span className="px-2.5 py-0.5 rounded-full bg-white/20 backdrop-blur-md text-white text-[10px] font-extrabold uppercase tracking-wider border border-white/30">
                  {selectedBusiness.category} • Dép. {selectedBusiness.department}
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-white mt-1.5 flex items-center gap-2">
                  {selectedBusiness.name}
                  {selectedBusiness.isVerified && (
                    <BadgeCheck className="w-5 h-5 text-blue-400" />
                  )}
                </h2>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6 md:p-8 overflow-y-auto space-y-6 flex-1 text-xs">
              {/* Logo & Info */}
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-2xl bg-slate-100 border border-slate-200 overflow-hidden flex items-center justify-center relative flex-shrink-0">
                    {selectedBusiness.logo ? (
                      <img
                        src={selectedBusiness.logo}
                        alt={selectedBusiness.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLElement).style.display = 'none';
                          const parent = (e.target as HTMLElement).parentElement;
                          if (parent) {
                            const fallback = parent.querySelector('.fallback-initials');
                            if (fallback) fallback.classList.remove('hidden');
                          }
                        }}
                      />
                    ) : null}
                    <span className={`font-black text-slate-700 text-base uppercase select-none ${selectedBusiness.logo ? 'hidden fallback-initials' : ''}`}>
                      {selectedBusiness.name.slice(0, 2)}
                    </span>
                  </div>

                  <div>
                    <h4 className="font-bold text-sm text-slate-900">{selectedBusiness.name}</h4>
                    <p className="text-slate-500 text-xs">{selectedBusiness.commune}, Haïti</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1 text-amber-500 font-extrabold text-xs sm:text-sm bg-amber-50 px-3 py-1.5 rounded-xl border border-amber-200">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                    <span>{selectedBusiness.rating.toFixed(1)}</span>
                  </div>

                  <div className="p-2 sm:p-2.5 rounded-xl bg-blue-50 text-[#00209F] font-bold text-xs border border-blue-100">
                    Score : {selectedBusiness.score}/1000
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-2">
                <h4 className="font-extrabold uppercase text-[11px] text-slate-400 tracking-wider">
                  À Propos de l'Entreprise
                </h4>
                <p className="text-slate-700 text-xs sm:text-sm leading-relaxed">
                  {selectedBusiness.description}
                </p>
              </div>

              {/* Practical Details Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#D21034] mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-bold text-slate-800 block text-[11px]">Département & Adresse :</span>
                    <span className="text-slate-600">{selectedBusiness.address}, {selectedBusiness.commune}, Dép. {selectedBusiness.department}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-slate-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-bold text-slate-800 block text-[11px]">Horaires :</span>
                    <span className="text-slate-600">{selectedBusiness.openingHours}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-[#00209F] mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-bold text-slate-800 block text-[11px]">Téléphone direct :</span>
                    <a href={`tel:${selectedBusiness.phone}`} className="text-[#00209F] font-bold hover:underline">
                      {selectedBusiness.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-bold text-slate-800 block text-[11px]">Paiements acceptés :</span>
                    <span className="text-slate-600 font-semibold">MonCash, NatCash, Espèces, Carte</span>
                  </div>
                </div>
              </div>

              {/* Services List */}
              {selectedBusiness.services && selectedBusiness.services.length > 0 && (
                <div className="space-y-3">
                  <h4 className="font-extrabold uppercase text-[11px] text-slate-400 tracking-wider flex items-center justify-between">
                    <span>Prestations & Devis ({selectedBusiness.services.length})</span>
                    <span className="text-emerald-600 font-bold normal-case">Contact direct disponible</span>
                  </h4>

                  <div className="space-y-2">
                    {selectedBusiness.services.map((s) => (
                      <div
                        key={s.id}
                        className="p-3.5 rounded-2xl bg-white border border-slate-200 flex items-center justify-between gap-3 hover:border-[#00209F] transition-colors"
                      >
                        <div>
                          <h5 className="font-bold text-slate-900 text-xs">{s.name}</h5>
                          <p className="text-slate-500 text-[11px]">{s.description}</p>
                        </div>

                        <div className="flex items-center gap-3 flex-shrink-0">
                          <span className="font-black text-xs text-emerald-600">
                            Dès {formatMoney(s.priceStartingAt)}
                          </span>
                          <button
                            onClick={() => {
                              setQuoteModalService({ business: selectedBusiness, service: s });
                            }}
                            className="px-3 py-1.5 rounded-xl bg-[#D21034] hover:bg-[#b00d2b] text-white font-extrabold text-[11px] transition-all"
                          >
                            Devis
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Products in stock if any */}
              {selectedBusiness.topProducts && selectedBusiness.topProducts.length > 0 && (
                <div className="space-y-3">
                  <h4 className="font-extrabold uppercase text-[11px] text-slate-400 tracking-wider">
                    Articles en Rayon ({selectedBusiness.topProducts.length})
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedBusiness.topProducts.map((p) => (
                      <div
                        key={p.id}
                        className="p-3 rounded-2xl bg-white border border-slate-200 flex items-center gap-3"
                      >
                        <img
                          src={p.image}
                          alt={p.name}
                          className="w-12 h-12 rounded-xl object-cover bg-slate-100 flex-shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <h5 className="font-bold text-slate-900 text-xs truncate">{p.name}</h5>
                          <p className="text-[#00209F] font-black text-xs mt-0.5">{formatMoney(p.price)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Modal Bottom Sticky CTA */}
            <div className="p-4 md:p-6 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3 flex-shrink-0">
              <a
                href={`https://wa.me/${selectedBusiness.whatsapp.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 px-4 rounded-xl bg-[#25D366] hover:bg-[#1DA851] text-white font-extrabold text-xs shadow-md shadow-emerald-600/20 flex items-center justify-center gap-2 transition-all active:scale-95"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Ouvrir WhatsApp Business</span>
              </a>

              <a
                href={`tel:${selectedBusiness.phone}`}
                className="py-3 px-5 rounded-xl bg-white border border-slate-200 text-slate-800 font-extrabold text-xs hover:bg-slate-100 flex items-center justify-center gap-1.5 transition-colors"
              >
                <Phone className="w-4 h-4 text-[#00209F]" />
                <span>Appeler</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* MODAL DEMANDE DE DEVIS EXPRESS */}
      {quoteModalService && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-fade-in"
          onClick={() => setQuoteModalService(null)}
        >
          <div
            className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 p-6 md:p-8 space-y-5 text-xs text-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <span className="text-[10px] font-extrabold uppercase text-[#00209F] tracking-wider">
                  Demande de Devis Express
                </span>
                <h3 className="text-lg font-black text-slate-900">
                  {quoteModalService.service.name}
                </h3>
                <p className="text-slate-500 text-[11px]">
                  Fournisseur : <strong className="text-slate-800">{quoteModalService.business.name}</strong> ({quoteModalService.business.commune}, Dép. {quoteModalService.business.department})
                </p>
              </div>
              <button
                onClick={() => setQuoteModalService(null)}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {isQuoteSent ? (
              <div className="p-8 text-center space-y-3 bg-emerald-50 rounded-2xl border border-emerald-200">
                <div className="w-12 h-12 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto shadow-md">
                  <Check className="w-6 h-6 stroke-[3]" />
                </div>
                <h4 className="font-extrabold text-base text-slate-900">Demande Transmise sur WhatsApp !</h4>
                <p className="text-xs text-slate-600">
                  La conversation avec le prestataire s'est ouverte avec tous vos détails pré-remplis.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSendQuote} className="space-y-4">
                <div className="p-3 rounded-2xl bg-emerald-50/70 border border-emerald-200 flex items-center justify-between">
                  <span className="font-bold text-emerald-800">Tarif de base estimé :</span>
                  <span className="font-black text-sm text-emerald-700">
                    Dès {formatMoney(quoteModalService.service.priceStartingAt)}
                  </span>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Votre Nom / Entreprise *</label>
                  <input
                    type="text"
                    required
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="Ex: Jean-Marc Baptiste"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 outline-none focus:border-[#00209F]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Téléphone / WhatsApp *</label>
                    <input
                      type="text"
                      required
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                      placeholder="+509 3800-0000"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 outline-none focus:border-[#00209F]"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Date d'intervention</label>
                    <input
                      type="date"
                      value={clientDate}
                      onChange={(e) => setClientDate(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 outline-none focus:border-[#00209F]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Précisions & Besoins particuliers</label>
                  <textarea
                    rows={3}
                    value={clientNotes}
                    onChange={(e) => setClientNotes(e.target.value)}
                    placeholder="Précisez votre demande, adresse exacte ou délai d'exécution..."
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 outline-none focus:border-[#00209F] resize-none"
                  />
                </div>

                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setQuoteModalService(null)}
                    className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold flex items-center gap-2 shadow-md shadow-emerald-600/25 active:scale-95"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Envoyer la demande sur WhatsApp</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
