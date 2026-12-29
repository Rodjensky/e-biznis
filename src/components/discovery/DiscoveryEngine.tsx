'use client';

import React, { useState, useMemo, useRef, useEffect } from 'react';
import { useBusiness } from '../../context/BusinessContext';
import {
  DiscoveryBusiness,
  mockDiscoveryBusinesses,
  businessProfileToDiscovery,
  parseNaturalLanguageQuery,
  HAITI_BUSINESS_CATEGORIES
} from '../../data/discoveryData';
import {
  Search,
  MapPin,
  Star,
  SlidersHorizontal,
  Globe,
  Phone,
  MessageSquare,
  Sparkles,
  ShoppingBag,
  Wrench,
  Building,
  Check,
  X,
  List,
  Map as MapIcon,
  ArrowRight,
  Clock,
  RotateCcw,
  Store,
  Laptop,
  Rocket
} from 'lucide-react';
import { WhatsAppIcon } from '../common/WhatsAppIcon';

const normalizeSearchText = (value: string) => value
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, ' ')
  .trim();

const getSearchTerms = (value: string, knownPlaces: string[] = []) => {
  let normalized = normalizeSearchText(value)
    .replace(/^(je cherche|je recherche|cherche|recherche|trouve|trouver)\s+/, '')
    .replace(/\b(?:a moins de|moins de|maximum|max|budget|au prix de)\s+(?:de\s*)?\d+(?:[.,]\d+)?\s*(?:dollars?|usd|gourdes?|htg)?/g, ' ')
    .replace(/\b\d+(?:[.,]\d+)?\s*(?:dollars?|usd|gourdes?|htg)\b/g, ' ');

  for (const place of knownPlaces) {
    const normalizedPlace = normalizeSearchText(place);
    if (normalizedPlace.length > 2) normalized = normalized.replace(new RegExp(`\\b${normalizedPlace.replace(/\s+/g, '\\s+')}\\b`, 'g'), ' ');
  }

  normalized = normalized.replace(/\bport au prince\b|\bpetion ville\b|\bcap haitien\b/g, ' ');
  const stopWords = new Set(['je', 'cherche', 'recherche', 'trouve', 'un', 'une', 'des', 'du', 'de', 'la', 'le', 'les', 'a', 'au', 'aux', 'en', 'pour', 'dans', 'chez', 'avec', 'mon', 'ma', 'mes', 'et', 'ou', 'moins', 'prix', 'dollar', 'dollars', 'usd', 'gourde', 'gourdes', 'htg', 'port', 'prince']);
  return normalized.split(/\s+/).filter((term) => term.length > 1 && !stopWords.has(term));
};

const matchesSearchTerms = (value: string, terms: string[]) => {
  if (!terms.length) return true;
  const normalized = normalizeSearchText(value);
  const matchedTerms = terms.filter((term) => normalized.includes(term)).length;
  return matchedTerms >= Math.max(1, Math.ceil(terms.length * 0.6));
};

const slogan = 'Le premier moteur de recherche pour le business en Haïti !';

export const DiscoveryEngine: React.FC = () => {
  const {
    formatMoney,
    setActiveTab,
    setAppMode,
    business,
    products,
    websiteConfig
  } = useBusiness();

  const [dbBusinesses, setDbBusinesses] = useState<DiscoveryBusiness[]>([]);
  const [topSearchedProducts, setTopSearchedProducts] = useState<any[]>([]);
  const [isDiscoveryLoading, setIsDiscoveryLoading] = useState(true);

  useEffect(() => {
    fetch('/api/discovery')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setDbBusinesses(data);
        }
      })
      .catch(() => undefined)
      .finally(() => setIsDiscoveryLoading(false));

    fetch('/api/top-searched')
      .then((res) => res.json())
      .then((data) => {
        if (data && Array.isArray(data.products)) {
          setTopSearchedProducts(data.products.filter((p: any) => p.isActive !== false));
        }
      })
      .catch(() => undefined);
  }, []);

  // Dynamic user-created businesses (all registered in DB)
  const currentBusinesses = useMemo(() => {
    return dbBusinesses;
  }, [dbBusinesses]);

  // Search states
  const [searchInput, setSearchInput] = useState('');
  const [activeQuery, setActiveQuery] = useState('');
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [isSuggestionsOpen, setIsSuggestionsOpen] = useState(false);
  const [selectedBusiness, setSelectedBusiness] = useState<DiscoveryBusiness | null>(null);

  // Filter states
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [filterBrand, setFilterBrand] = useState<string>('all');
  const [filterCommune, setFilterCommune] = useState<string>('all');
  const [filterMaxPrice, setFilterMaxPrice] = useState<number | null>(null);
  const [filterMinRating, setFilterMinRating] = useState<number>(0);
  const [filterOnlyVerified, setFilterOnlyVerified] = useState<boolean>(false);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const guideSectionRef = useRef<HTMLElement>(null);
  const guideAnimationStartedRef = useRef(false);
  const [guideVisible, setGuideVisible] = useState(false);

  useEffect(() => {
    const el = guideSectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !guideAnimationStartedRef.current) {
          guideAnimationStartedRef.current = true;
          setGuideVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target as Node)) {
        setIsSuggestionsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Suggestions connectées aux données réelles de la base (produits, entreprises, catégories)
  const suggestions = useMemo(() => {
    const terms = getSearchTerms(searchInput, currentBusinesses.flatMap((business) => [business.commune, business.department]));
    if (!terms.length) return [];
    const results: { text: string; type: 'Produit' | 'Entreprise'; subtitle?: string }[] = [];
    const seen = new Set<string>();
    const registeredProducts = currentBusinesses.flatMap((business) => (business.topProducts || []).map((product) => ({ product, business })));
    for (const { product, business } of registeredProducts) {
      if (matchesSearchTerms(`${product.name} ${product.category} ${product.brand}`, terms) && !seen.has(`product:${product.id}`)) {
        seen.add(`product:${product.id}`);
        results.push({ text: product.name, type: 'Produit', subtitle: `${business.name} · ${product.category}` });
      }
      if (results.length >= 4) break;
    }
    for (const business of currentBusinesses) {
      if (matchesSearchTerms(`${business.name} ${business.category} ${business.commune} ${business.department}`, terms) && !seen.has(`business:${business.id}`)) {
        seen.add(`business:${business.id}`);
        results.push({ text: business.name, type: 'Entreprise', subtitle: `${business.category} · ${business.commune}` });
      }
      if (results.length >= 6) break;
    }
    return results.slice(0, 5);
  }, [searchInput, currentBusinesses]);

  // Execute Natural Language Search
  const handleExecuteSearch = (queryText: string) => {
    const cleanQuery = queryText.trim();
    setActiveQuery(cleanQuery);
    setIsSuggestionsOpen(false);

    setFilterCategory('all');
    setFilterBrand('all');
    setFilterCommune('all');
    setFilterMaxPrice(null);
    setFilterMinRating(0);
    setFilterOnlyVerified(false);
    const priceMatch = normalizeSearchText(cleanQuery).match(/(?:moins de|maximum|max|budget)\s+(?:de\s*)?(\d+(?:[.,]\d+)?)/);
    if (priceMatch) {
      const amount = Number(priceMatch[1].replace(',', '.'));
      const isHtg = /\b(?:gourdes?|htg)\b/i.test(cleanQuery);
      if (Number.isFinite(amount)) setFilterMaxPrice(isHtg ? amount / 135 : amount);
    }
  };

  const handleResetFilters = () => {
    setFilterCategory('all');
    setFilterBrand('all');
    setFilterCommune('all');
    setFilterMaxPrice(null);
    setFilterMinRating(0);
    setFilterOnlyVerified(false);
    setActiveQuery('');
    setSearchInput('');
  };

  const activeSearchTerms = useMemo(() => getSearchTerms(activeQuery, currentBusinesses.flatMap((business) => [business.commune, business.department])), [activeQuery, currentBusinesses]);

  // Filter only businesses and products returned by the registered-businesses API.
  const filteredBusinesses = useMemo(() => currentBusinesses.filter((b) => {
    const businessText = `${b.name} ${b.category} ${b.description} ${b.brands.join(' ')} ${b.subcategories.join(' ')} ${b.commune} ${b.department}`;
    const matchesKeyword = !activeSearchTerms.length || matchesSearchTerms(businessText, activeSearchTerms) || b.topProducts.some((p) => matchesSearchTerms(`${p.name} ${p.category} ${p.brand}`, activeSearchTerms));
    const matchesCategory = filterCategory === 'all' || b.category.toLowerCase().includes(filterCategory.toLowerCase()) || b.subcategories.some((sc) => sc.toLowerCase().includes(filterCategory.toLowerCase()));
    const matchesBrand = filterBrand === 'all' || b.brands.some((brand) => brand.toLowerCase().includes(filterBrand.toLowerCase()));
    const matchesCommune = filterCommune === 'all' || b.commune.toLowerCase().includes(filterCommune.toLowerCase()) || b.department.toLowerCase().includes(filterCommune.toLowerCase());
    const matchesRating = filterMinRating === 0 || b.rating >= filterMinRating;
    const matchesVerified = !filterOnlyVerified || b.isVerified;
    return matchesKeyword && matchesCategory && matchesBrand && matchesCommune && matchesRating && matchesVerified;
  }), [currentBusinesses, activeSearchTerms, filterCategory, filterBrand, filterCommune, filterMinRating, filterOnlyVerified]);

  const allFilteredProducts = useMemo(() => {
    const prods: { business: DiscoveryBusiness; product: DiscoveryBusiness['topProducts'][0] }[] = [];
    filteredBusinesses.forEach((b) => {
      const businessMatchesQuery = matchesSearchTerms(b.name, activeSearchTerms);
      b.topProducts.forEach((p) => {
        const productMatchesQuery = matchesSearchTerms(`${p.name} ${p.category} ${p.brand}`, activeSearchTerms);
        const matchesQuery = !activeSearchTerms.length || productMatchesQuery || businessMatchesQuery;
        const matchesMaxPrice = !filterMaxPrice || p.price <= filterMaxPrice;
        const matchesBrand = filterBrand === 'all' || p.brand.toLowerCase().includes(filterBrand.toLowerCase());
        if (matchesQuery && matchesMaxPrice && matchesBrand) prods.push({ business: b, product: p });
      });
    });
    return prods;
  }, [filteredBusinesses, activeSearchTerms, filterMaxPrice, filterBrand]);

  const allFilteredServices = useMemo(() => {
    const srvs: { business: DiscoveryBusiness; service: DiscoveryBusiness['services'][0] }[] = [];
    filteredBusinesses.forEach((b) => {
      b.services.forEach((service) => {
        if (!activeSearchTerms.length || matchesSearchTerms(`${service.name} ${service.description}`, activeSearchTerms) || matchesSearchTerms(b.name, activeSearchTerms)) srvs.push({ business: b, service });
      });
    });
    return srvs;
  }, [filteredBusinesses, activeSearchTerms]);

  const parsedIntent = useMemo(() => parseNaturalLanguageQuery(activeQuery), [activeQuery]);

  return (
    <div className="min-h-full bg-white text-slate-900 flex flex-col justify-between select-none font-sans">
      {/* HERO DISCOVERY SECTION */}
      <div id="decouverte" className="relative bg-white border-b border-slate-100 px-4 py-16 md:py-20 overflow-hidden">
        <div className="max-w-4xl mx-auto text-center space-y-6 relative z-10">
          <p className="font-script text-2xl md:text-3xl text-slate-700 font-medium">
            <span className="sr-only">{slogan}</span>
            <span aria-hidden="true" className="font-script">
              {Array.from(slogan, (letter, index) => (
                <span key={index} className="slogan-letter" style={{ animationDelay: `${index * 95}ms` }}>
                  {letter}
                </span>
              ))}
            </span>
          </p>

          <h1 className="text-3xl md:text-5xl font-black tracking-tight text-slate-900 leading-tight">
            Découvrez facilement les meilleures{' '}
            <span className="text-[#00209F]">entreprises et produits vérifiés</span> disponibles près de chez vous en Haïti.
          </h1>

          {/* Prominent Smart Search Bar */}
          <div ref={searchContainerRef} className="relative max-w-3xl mx-auto">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleExecuteSearch(searchInput);
              }}
              className="search-field flex items-center gap-2 p-2 bg-white border"
            >
              <div className="pl-3 text-slate-400">
                <Search className="w-5 h-5" />
              </div>
              <input
                ref={searchInputRef}
                type="text"
                value={searchInput}
                onChange={(e) => {
                  setSearchInput(e.target.value);
                  setIsSuggestionsOpen(true);
                }}
                onFocus={() => setIsSuggestionsOpen(true)}
                placeholder="Ex : « Je cherche un laptop HP à moins de 700 dollars à Port-au-Prince »"
                className="flex-1 bg-transparent px-2 py-2 text-xs md:text-sm text-slate-900 placeholder-slate-400 outline-none"
              />
              {/* SOLID RED SEARCH BUTTON */}
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-[#D21034] hover:bg-[#b00d2b] text-white font-bold text-xs shadow-sm transition-all active:scale-95 flex items-center gap-1.5 cursor-pointer"
              >
                <span>Rechercher</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Database-connected Autocomplete dropdown */}
            {isSuggestionsOpen && getSearchTerms(searchInput, currentBusinesses.flatMap((business) => [business.commune, business.department])).length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-slate-200 rounded-2xl shadow-xl p-2 z-50 text-left animate-fade-in divide-y divide-slate-100">
                <div className="px-3.5 py-2 text-[10px] font-black text-slate-400 uppercase tracking-wider flex items-center justify-between">
                  <span>Résultats du réseau e-biznis</span>
                  <span className="text-[10px] text-slate-400 font-medium lowercase">({suggestions.length} trouvés)</span>
                </div>
                {!suggestions.length && (
                  <p className="px-3.5 py-4 text-sm text-slate-500">
                    {isDiscoveryLoading ? 'Recherche dans les entreprises enregistrées…' : 'Aucune entreprise ou produit trouvé.'}
                  </p>
                )}
                <div className="py-1">
                  {suggestions.map((sug, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setSearchInput(sug.text);
                        handleExecuteSearch(sug.text);
                      }}
                      className="w-full flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs text-slate-700 hover:text-[#00209F] hover:bg-slate-50 rounded-xl transition-colors text-left cursor-pointer"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <Search className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                        <div className="min-w-0">
                          <p className="font-bold text-slate-900 truncate">{sug.text}</p>
                          {sug.subtitle && (
                            <p className="text-[10px] text-slate-400 truncate">{sug.subtitle}</p>
                          )}
                        </div>
                      </div>
                      <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md bg-slate-100 text-slate-500 border border-slate-200 flex-shrink-0">
                        {sug.type}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {false && <>
          {/* Discovery by Need Quick Links without background or colored icons */}
          <div className="flex items-center justify-center gap-x-4 gap-y-1.5 flex-wrap text-xs pt-1 text-slate-500">
            <span className="text-[11px] text-slate-400 font-medium">Recherches populaires :</span>
            {[
              { label: 'Équiper mon bureau', query: 'Ordinateur portable, imprimante et réseau entreprise' },
              { label: 'Laptops HP / Dell', query: 'Ordinateurs portables HP Dell' },
              { label: 'Énergie Solaire & Onduleurs', query: 'Système solaire EcoFlow Deye' },
              { label: 'Kit Starlink Haïti', query: 'Starlink kit V4' },
              { label: 'Créer un site web', query: 'Création site web et e-commerce' },
            ].map((pill, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setSearchInput(pill.query);
                  handleExecuteSearch(pill.query);
                }}
                className="text-[12px] text-slate-500 hover:text-slate-900 hover:underline transition-colors font-medium cursor-pointer"
              >
                {pill.label}
              </button>
            ))}
          </div>
          </>}

          {/* Extracted NLP Intent Banner */}
          {parsedIntent.detectedKeywords.length > 0 && (
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-xs">
              <span className="text-slate-500 font-medium">Filtres détectés :</span>
              {parsedIntent.detectedKeywords.map((kw, idx) => (
                <span key={idx} className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-[#00209F] font-bold text-[11px]">
                  {kw}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {activeQuery && (
        <section className="w-full bg-slate-50/70 px-4 py-8 md:px-8" aria-live="polite">
          <div className="mx-auto max-w-7xl space-y-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Résultats de recherche</p>
                <h2 className="mt-1 text-xl font-bold text-slate-900">« {activeQuery} »</h2>
              </div>
              <button type="button" onClick={handleResetFilters} className="shrink-0 text-sm font-semibold text-slate-600 hover:text-slate-900">Effacer</button>
            </div>

            {isDiscoveryLoading ? (
              <p className="rounded-xl bg-white px-5 py-6 text-sm text-slate-500">Recherche dans les entreprises enregistrées…</p>
            ) : !filteredBusinesses.length || (!allFilteredProducts.length && !filteredBusinesses.some((b) => matchesSearchTerms(b.name, activeSearchTerms))) ? (
              <p className="rounded-xl bg-white px-5 py-6 text-sm text-slate-600">Aucune entreprise ou aucun produit trouvé pour cette recherche.</p>
            ) : (
              <div className="space-y-7">
                {filteredBusinesses.filter((b) => matchesSearchTerms(b.name, activeSearchTerms)).length > 0 && (
                  <div className="space-y-3">
                    <h3 className="text-sm font-semibold text-slate-800">Entreprises</h3>
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {filteredBusinesses.filter((b) => matchesSearchTerms(b.name, activeSearchTerms)).map((b) => (
                        <button key={b.id} type="button" onClick={() => setSelectedBusiness(b)} className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 text-left transition-colors hover:border-slate-400">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-slate-100 text-sm font-bold text-slate-600">
                            {b.logo ? <img src={b.logo} alt="" className="h-full w-full object-cover" /> : b.name.slice(0, 2).toUpperCase()}
                          </div>
                          <span className="min-w-0 flex-1"><strong className="block truncate text-sm text-slate-900">{b.name}</strong><span className="mt-0.5 block truncate text-xs text-slate-500">{b.category} · {b.commune}</span></span>
                          <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {allFilteredProducts.length > 0 && (
                  <div className="space-y-3">
                    <h3 className="text-sm font-semibold text-slate-800">Produits ({allFilteredProducts.length})</h3>
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {allFilteredProducts.slice(0, 12).map(({ business: seller, product }) => (
                        <button key={`${seller.id}-${product.id}`} type="button" onClick={() => setSelectedBusiness(seller)} className="group flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-3 text-left transition-colors hover:border-slate-400">
                          <img src={product.image} alt="" className="h-16 w-16 shrink-0 rounded-lg bg-slate-100 object-cover" />
                          <span className="min-w-0 flex-1"><strong className="block truncate text-sm text-slate-900">{product.name}</strong><span className="mt-0.5 block truncate text-xs text-slate-500">Vendu par {seller.name}</span><span className="mt-1 block text-sm font-bold text-slate-900">{formatMoney(product.price)}</span></span>
                          <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-slate-700" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      )}

      {/* 3-STEP HOW IT WORKS GUIDE SECTION */}
      <section
        ref={guideSectionRef}
        className="bg-white border-b border-slate-100 py-20 px-4 md:px-8"
      >
        <div className="max-w-6xl mx-auto space-y-14">
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-black tracking-tight text-slate-900 font-sans">
              Des fonctionnalités puissantes qui simplifient tout.
            </h2>
            <p className="text-xs md:text-sm text-slate-500 font-normal">
              Digitalisez votre commerce et développez vos ventes en 3 étapes intuitives.
            </p>
          </div>

          {/* Three original steps with their illustrations, arrows and animations */}
          <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-10 md:gap-4 lg:gap-8">
            <div
              className={`flex-1 max-w-xs text-center space-y-4 px-2 ${guideVisible ? 'animate-step-drop' : 'opacity-0'}`}
              style={guideVisible ? { animationDelay: '100ms' } : undefined}
            >
              <div className="flex items-center justify-center mx-auto">
                <img src="/images/guide/step1.png" alt="Créer votre compte" className="w-12 h-12 object-contain mix-blend-multiply" />
              </div>
              <div className="space-y-2">
                <h3 className="font-extrabold text-sm sm:text-base text-slate-900">Créez votre compte</h3>
                <p className="text-xs text-slate-500 leading-relaxed mx-auto">
                  Présentez votre entreprise, ajoutez vos coordonnées, puis choisissez votre forfait et votre mode de facturation.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-center flex-shrink-0 md:pt-12">
              <img src="/images/guide/arrow-step.png" alt="" aria-hidden="true" className={`w-12 md:w-20 lg:w-24 h-auto object-contain mix-blend-multiply rotate-90 md:rotate-0 select-none pointer-events-none ${guideVisible ? 'animate-arrow-reveal' : 'opacity-0'}`} style={guideVisible ? { animationDelay: '900ms' } : undefined} />
            </div>

            <div
              className={`flex-1 max-w-xs text-center space-y-4 px-2 ${guideVisible ? 'animate-step-drop' : 'opacity-0'}`}
              style={guideVisible ? { animationDelay: '1550ms' } : undefined}
            >
              <div className="flex items-center justify-center mx-auto">
                <img src="/images/guide/step2.svg" alt="Configurer votre système" className="w-12 h-12 object-contain" />
              </div>
              <div className="space-y-2">
                <h3 className="font-extrabold text-sm sm:text-base text-slate-900">Configurez votre système</h3>
                <p className="text-xs text-slate-500 leading-relaxed mx-auto">
                  Créer votre website sans coder une seule ligne. Ajoutez vos produits et préparez votre boutique avant de la publier.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-center flex-shrink-0 md:pt-12">
              <img src="/images/guide/arrow-step.png" alt="" aria-hidden="true" className={`w-12 md:w-20 lg:w-24 h-auto object-contain mix-blend-multiply rotate-90 md:rotate-0 select-none pointer-events-none ${guideVisible ? 'animate-arrow-reveal' : 'opacity-0'}`} style={guideVisible ? { animationDelay: '2350ms' } : undefined} />
            </div>

            <div
              className={`flex-1 max-w-xs text-center space-y-4 px-2 ${guideVisible ? 'animate-step-drop' : 'opacity-0'}`}
              style={guideVisible ? { animationDelay: '3000ms' } : undefined}
            >
              <div className="flex items-center justify-center mx-auto">
                <img src="/images/guide/step3.png" alt="Commencer à vendre" className="w-12 h-12 object-contain mix-blend-multiply" />
              </div>
              <div className="space-y-2">
                <h3 className="font-extrabold text-sm sm:text-base text-slate-900">Commencez à vendre</h3>
                <p className="text-xs text-slate-500 leading-relaxed mx-auto">
                  Encaissez en magasin avec le POS ou recevez les commandes de votre boutique publiée. Suivez vos ventes et votre activité dans votre espace de gestion.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: 3 PRODUITS LES PLUS RECHERCHÉS EN HAÏTI */}
      <section className="max-w-7xl mx-auto w-full px-4 md:px-8 py-10 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl md:text-[28px] font-bold text-slate-900 tracking-tight">
              Produits les plus recherchés en Haïti
            </h2>
            <p className="text-sm text-slate-500 mt-1.5 leading-relaxed">
              Les équipements technologiques et solutions d'énergie les plus demandés à travers les 10 départements.
            </p>
          </div>

          <button
            onClick={() => setAppMode('products')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition-colors whitespace-nowrap self-start md:self-auto"
          >
            <span>Voir le catalogue</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Top Searched Products Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {topSearchedProducts.map((prod) => (
            <div
              key={prod.id}
              onClick={() => setAppMode('products')}
              className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between cursor-pointer transition-shadow hover:shadow-md"
            >
              <div className="space-y-3.5">
                {/* Product Image */}
                <div className="relative h-48 w-full rounded-xl overflow-hidden bg-slate-100">
                  <img
                    src={prod.image}
                    alt={prod.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1508873696983-2df5293cb32f?w=600&auto=format&fit=crop&q=80';
                    }}
                  />
                  <span className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-md text-[10px] font-semibold bg-slate-950/85 text-white">
                    {prod.brand}
                  </span>
                </div>

                {/* Seller & Department info */}
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                  <div className="flex items-center gap-1.5">
                    <div className="w-6 h-6 rounded-md bg-slate-100 flex items-center justify-center overflow-hidden flex-shrink-0 text-[10px] font-bold text-slate-700">
                      {(prod.seller || 'EB').slice(0, 2).toUpperCase()}
                    </div>
                    <span className="text-slate-700 font-semibold truncate">{prod.seller || 'e-biznis'}</span>
                  </div>
                  <span className="flex items-center gap-1 text-slate-600">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    {prod.department || 'Haïti'}
                  </span>
                </div>

                {/* Title & Desc */}
                <div className="space-y-1.5">
                  <h3 className="font-semibold text-[15px] text-slate-900 line-clamp-2 leading-snug">
                    {prod.name}
                  </h3>
                  <p className="text-sm text-slate-500 line-clamp-2 leading-relaxed font-normal">
                    {prod.desc}
                  </p>
                </div>

                {/* Bullet tags */}
                <div className="space-y-1 pt-1">
                  {(prod.features || []).map((feat: string, idx: number) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-600">
                      <Check className="w-3.5 h-3.5 mt-0.5 text-emerald-700 flex-shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Price & Action */}
              <div className="mt-5 pt-3 flex items-center justify-between gap-3">
                <div className="font-bold text-lg text-slate-900 leading-none">
                  {formatMoney(prod.price)}
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setAppMode('products');
                  }}
                  className="px-4 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-700 text-white text-sm font-semibold transition-colors flex items-center gap-2"
                >
                  <span>Commander</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 2: 3 ENTREPRISES LES PLUS RECHERCHÉES EN HAÏTI */}
      <section className="max-w-7xl mx-auto w-full px-4 md:px-8 py-10 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-2 border-b border-slate-200">
          <div>
            <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
              Entreprises populaires & très recherchées
            </h2>
            <p className="text-xs md:text-sm text-slate-500 mt-1">
              Les entreprises de référence sélectionnées pour leur fiabilité, service client et conformité aux standards e-biznis.
            </p>
          </div>

          <button
            onClick={() => setAppMode('services')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-[#D21034] text-white text-xs font-bold shadow-xs transition-all active:scale-95 whitespace-nowrap self-start md:self-auto"
          >
            <span>Explorer Nos Entreprises (10 Départements)</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Dynamic Top Searched Enterprises Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {currentBusinesses.slice(0, 3).map((biz) => (
            <div
              key={biz.id}
              onClick={() => setAppMode('services')}
              className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-200 flex flex-col justify-between cursor-pointer"
            >
              <div className="space-y-4">
                {/* Header with Logo, Title and Verified Badge */}
                <div className="flex items-start gap-3.5">
                  <div className="w-14 h-14 rounded-2xl bg-slate-100 border border-slate-200 overflow-hidden flex items-center justify-center flex-shrink-0 relative">
                    {biz.logo ? (
                      <img
                        src={biz.logo}
                        alt={biz.name}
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
                    <span className={`font-black text-slate-700 text-base uppercase select-none ${biz.logo ? 'hidden fallback-initials' : ''}`}>
                      {biz.name.slice(0, 2)}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <h3 className="font-extrabold text-sm md:text-base text-slate-900">
                        {biz.name}
                      </h3>
                      
                    </div>
                    <p className="text-[11px] font-semibold text-slate-500">{biz.category}</p>
                    <div className="flex items-center gap-1 text-[10px] text-amber-600 font-bold">
                      <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                      <span>{biz.rating} ({biz.reviewsCount} avis clients)</span>
                    </div>
                  </div>
                </div>

                {/* Tagline */}
                <p className="text-xs text-slate-600 font-normal leading-relaxed line-clamp-2">
                  {biz.tagline}
                </p>

                {/* Location and Department */}
                <div className="text-xs text-slate-500 font-medium">
                  <span className="truncate">{biz.address} • <strong className="text-slate-700 font-bold">{biz.department}</strong></span>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {biz.tags.map((t, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-lg bg-transparent border border-slate-200 text-[10px] font-semibold text-slate-700"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Website / Contact Button */}
              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] text-slate-400 font-medium">
                  {biz.productsCount} articles & services
                </span>

                {biz.website && biz.website.trim() !== '' ? (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      window.open(`/store/${biz.slug || 'mon-entreprise'}`, '_blank');
                    }}
                    className="px-4 py-2 rounded-xl bg-[#D21034] hover:bg-[#b00d2b] text-white text-xs font-bold shadow-xs flex items-center gap-1.5 transition-all"
                  >
                    <Globe className="w-3.5 h-3.5" />
                    <span>Voir Website</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setAppMode('services');
                    }}
                    className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold shadow-xs flex items-center gap-1.5 transition-all"
                  >
                    <Phone className="w-3.5 h-3.5 text-slate-500" />
                    <span>Contacter</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>



      {/* SLIDE-OVER DRAWER WITH PARALLAX HEADER */}
      {selectedBusiness && (
        <div className="fixed inset-0 z-50 overflow-hidden select-none">
          {/* Backdrop Blur Overlay */}
          <div
            className="absolute inset-0 bg-slate-950/70 backdrop-blur-md transition-opacity animate-fade-in"
            onClick={() => setSelectedBusiness(null)}
          />

          <div className="fixed inset-y-0 right-0 max-w-2xl w-full flex pl-10">
            <div
              className="w-full bg-white shadow-2xl border-l border-slate-200 flex flex-col justify-between overflow-hidden transform transition-transform duration-300 ease-out animate-slide-in-right text-xs text-slate-900"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top Sticky Action Bar with Close Button */}
              <div className="absolute top-4 right-4 z-30 flex items-center gap-2">
                <button
                  onClick={() => setSelectedBusiness(null)}
                  className="p-2.5 rounded-full bg-slate-900/70 hover:bg-slate-900 text-white backdrop-blur-md shadow-lg transition-all active:scale-95"
                  title="Fermer le panneau (Échap)"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable Body with Parallax Cover Banner */}
              <div className="flex-1 overflow-y-auto custom-scrollbar relative">
                {/* Parallax Hero Cover Image */}
                <div className="relative h-64 sm:h-72 w-full overflow-hidden group bg-slate-900">
                  <img
                    src={selectedBusiness.coverImage}
                    alt={selectedBusiness.name}
                    className="w-full h-full object-cover transform scale-105 group-hover:scale-110 transition-transform duration-700 ease-out brightness-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                  {/* Badges on Top of Cover */}
                  <div className="absolute bottom-4 left-6 right-6 flex items-end justify-between gap-4 text-white z-10">
                    <div>
                      <span className="px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-[10px] font-extrabold uppercase tracking-wider border border-white/30">
                        {selectedBusiness.category}
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white mt-1.5 drop-shadow-md">
                        {selectedBusiness.name}
                      </h2>
                    </div>

                    <div className="p-3 rounded-2xl bg-white/15 backdrop-blur-md border border-white/25 text-right flex-shrink-0">
                      <span className="text-[10px] text-slate-200 uppercase font-bold block">Community Score</span>
                      <p className="text-xl font-black text-white">{selectedBusiness.score} <span className="text-xs font-normal text-white/80">/ 1000</span></p>
                    </div>
                  </div>
                </div>

                {/* Content Container */}
                <div className="p-6 md:p-8 space-y-6 bg-white">
                  {/* Business Identity & Quick Stats */}
                  <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-100">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-2xl bg-slate-100 ring-4 ring-slate-100 shadow-md overflow-hidden flex items-center justify-center -mt-12 relative z-20 flex-shrink-0">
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
                        <span className={`font-black text-slate-700 text-lg uppercase select-none ${selectedBusiness.logo ? 'hidden fallback-initials' : ''}`}>
                          {selectedBusiness.name.slice(0, 2)}
                        </span>
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="font-extrabold text-sm text-slate-900">{selectedBusiness.name}</span>
                        </div>
                        <p className="text-slate-500 font-medium text-[11px] mt-0.5">
                          {selectedBusiness.commune}, Haïti • {selectedBusiness.subcategories.slice(0, 2).join(', ')}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 text-amber-500 font-extrabold text-sm bg-amber-50 px-2.5 py-1 rounded-xl border border-amber-200">
                      <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                      <span>{selectedBusiness.rating.toFixed(1)}</span>
                      <span className="text-[10px] text-slate-400 font-normal">({selectedBusiness.reviewsCount} avis)</span>
                    </div>
                  </div>

                  {/* Description */}
                  <div className="space-y-2">
                    <h3 className="font-extrabold text-slate-900 text-xs uppercase tracking-wider">À Propos de l'Établissement</h3>
                    <p className="text-slate-600 leading-relaxed text-xs font-normal">
                      {selectedBusiness.description}
                    </p>
                  </div>

                  {/* Practical Haitian Coordinates */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-200">
                    <div className="flex items-start gap-2.5">
                      <MapPin className="w-4 h-4 text-[#D21034] flex-shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold text-slate-800 block text-[11px]">Adresse physique :</span>
                        <span className="text-slate-500">{selectedBusiness.address}, {selectedBusiness.commune}</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <Clock className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold text-slate-800 block text-[11px]">Horaires d'ouverture :</span>
                        <span className="text-slate-500">{selectedBusiness.openingHours}</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <Phone className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold text-slate-800 block text-[11px]">Téléphone direct :</span>
                        <span className="text-slate-500">{selectedBusiness.phone}</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <Sparkles className="w-4 h-4 text-[#00209F] flex-shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold text-slate-800 block text-[11px]">Paiements acceptés :</span>
                        <span className="text-slate-700 font-bold">MonCash • NatCash • Cash</span>
                      </div>
                    </div>
                  </div>

                  {/* Available Products in Stock */}
                  {selectedBusiness.topProducts.length > 0 && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h3 className="font-extrabold uppercase tracking-wider text-slate-900 text-xs flex items-center gap-1.5">
                          <ShoppingBag className="w-4 h-4 text-[#00209F]" />
                          Produits Disponibles en Rayon ({selectedBusiness.topProducts.length})
                        </h3>
                        <span className="text-[11px] text-emerald-600 font-bold">En stock immédiat</span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {selectedBusiness.topProducts.map((p) => (
                          <div
                            key={p.id}
                            className="p-3.5 rounded-2xl bg-white border border-slate-200 hover:border-[#00209F] transition-all space-y-2.5 group shadow-xs"
                          >
                            <div className="relative h-28 w-full rounded-xl overflow-hidden bg-slate-100">
                              <img
                                src={p.image}
                                alt={p.name}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                              />
                              <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-white/90 text-slate-800 text-[10px] font-bold">
                                {p.brand}
                              </span>
                            </div>

                            <div>
                              <h5 className="font-bold text-slate-900 line-clamp-1 group-hover:text-[#00209F] transition-colors">
                                {p.name}
                              </h5>
                              <div className="flex items-baseline justify-between mt-1">
                                <span className="font-black text-sm text-[#00209F]">
                                  {formatMoney(p.price)}
                                </span>
                                <span className="text-[10px] text-slate-400">
                                  {p.inStock ? '🟢 Dispo' : '🔴 Rupture'}
                                </span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Services if available */}
                  {selectedBusiness.services.length > 0 && (
                    <div className="space-y-3">
                      <h3 className="font-extrabold uppercase tracking-wider text-slate-900 text-xs flex items-center gap-1.5">
                        <Wrench className="w-4 h-4 text-emerald-600" />
                        Services Proposés
                      </h3>

                      <div className="space-y-2">
                        {selectedBusiness.services.map((s) => (
                          <div key={s.id} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                            <div>
                              <p className="font-bold text-slate-900 text-xs">{s.name}</p>
                              <p className="text-[11px] text-slate-500">{s.description}</p>
                            </div>
                            <span className="font-extrabold text-xs text-emerald-600 whitespace-nowrap ml-3">
                              Dès {formatMoney(s.priceStartingAt)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Bottom Sticky Action Buttons */}
              <div className="p-4 md:p-6 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3 z-20">
                <a
                  href={`https://wa.me/${selectedBusiness.whatsapp.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 px-4 rounded-2xl bg-[#25D366] hover:bg-[#1DA851] text-white font-extrabold text-xs shadow-md shadow-emerald-600/20 transition-all flex items-center justify-center gap-2 active:scale-95"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Commander sur WhatsApp</span>
                </a>

                {selectedBusiness.website && selectedBusiness.website.trim() !== '' && (
                  <a
                    href={selectedBusiness.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3 px-5 rounded-2xl bg-[#D21034] hover:bg-[#b00d2b] text-white font-extrabold text-xs shadow-md shadow-red-600/20 transition-all flex items-center justify-center gap-2 active:scale-95"
                  >
                    <Globe className="w-4 h-4" />
                    <span className="hidden sm:inline">Visiter la boutique</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
