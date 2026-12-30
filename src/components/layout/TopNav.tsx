'use client';

import React, { useState, useEffect } from 'react';
import { useBusiness, AppMode } from '../../context/BusinessContext';
import { DiscoveryBusiness } from '../../data/discoveryData';
import {
  Search,
  Building,
  Building2,
  DollarSign,
  ChevronDown,
  Sparkles,
  Check,
  Globe,
  ExternalLink,
  LogOut,
  Store,
  ShieldAlert,
  Plus
} from 'lucide-react';

import { LoginModal } from '../auth/LoginModal';

export const TopNav: React.FC = () => {
  const {
    business,
    switchBusiness,
    activeLocation,
    locations,
    setActiveLocationId,
    locationFilterId,
    setLocationFilterId,
    currency,
    setCurrency,
    setIsCommandPaletteOpen,
    setActiveTab,
    appMode,
    setAppMode,
    websiteConfig,
  } = useBusiness();

  const [isCurrencyDropdownOpen, setIsCurrencyDropdownOpen] = useState(false);
  const [isLocationDropdownOpen, setIsLocationDropdownOpen] = useState(false);
  const [isCompanyDropdownOpen, setIsCompanyDropdownOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [dbBusinesses, setDbBusinesses] = useState<DiscoveryBusiness[]>([]);

  useEffect(() => {
    fetch('/api/discovery')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setDbBusinesses(data);
        }
      })
      .catch(() => {});
  }, []);

  // 1. PUBLIC DISCOVERY, PRODUCTS, SERVICES, PRICING & CONTACT HEADER
  if (
    appMode === 'discovery' ||
    appMode === 'products' ||
    appMode === 'flash' ||
    appMode === 'services' ||
    appMode === 'pricing' ||
    appMode === 'contact'
  ) {
    return (
      <header className="h-19 sm:h-20 bg-white border-b border-slate-100 shadow-[0_1px_6px_rgba(0,0,0,0.03)] px-4 md:px-8 flex items-center justify-between sticky top-0 z-50 select-none font-sans">
        {/* Left: Brand Logo */}
        <div
          onClick={() => {
            setAppMode('discovery');
            setActiveTab('dashboard');
          }}
          className="flex items-center cursor-pointer group"
          title="Accueil e-biznis"
        >
          <img
            src="/images/e-biznis_logo_2-removebg.png"
            alt="e-biznis"
            className="h-11 sm:h-13 w-auto max-w-[220px] object-contain transition-transform group-hover:scale-105"
          />
        </div>

        {/* Center: Centered Navigation Links */}
        <nav className="hidden md:flex items-center gap-7 text-xs font-semibold text-slate-600 absolute left-1/2 -translate-x-1/2">
          <button
            onClick={() => setAppMode('discovery')}
            className={`hover:text-[#00209F] transition-colors cursor-pointer ${
              appMode === 'discovery' ? 'text-[#00209F] font-extrabold' : ''
            }`}
          >
            Accueil
          </button>
          <button
            onClick={() => setAppMode('products')}
            className={`hover:text-[#00209F] transition-colors cursor-pointer ${
              appMode === 'products' ? 'text-[#00209F] font-extrabold' : ''
            }`}
          >
            Produits
          </button>
          <button
            onClick={() => setAppMode('flash')}
            className={`hover:text-[#D21034] transition-colors cursor-pointer ${
              appMode === 'flash' ? 'text-[#D21034] font-extrabold' : ''
            }`}
          >
            Offres Flash
          </button>
          <button
            onClick={() => setAppMode('services')}
            className={`hover:text-[#00209F] transition-colors cursor-pointer ${
              appMode === 'services' ? 'text-[#00209F] font-extrabold' : ''
            }`}
          >
            Nos Entreprises
          </button>
          <button
            onClick={() => setAppMode('pricing')}
            className={`hover:text-[#00209F] transition-colors cursor-pointer ${
              appMode === 'pricing' ? 'text-[#00209F] font-extrabold' : ''
            }`}
          >
            Tarifs & Forfaits
          </button>
          <button
            onClick={() => setAppMode('contact')}
            className={`hover:text-[#00209F] transition-colors cursor-pointer ${
              appMode === 'contact' ? 'text-[#00209F] font-extrabold' : ''
            }`}
          >
            Contact
          </button>
        </nav>

        {/* Right Controls matching modern rounded pill aesthetic */}
        <div className="flex items-center gap-2.5">
          {/* Currency Switcher Pill */}
          <div className="relative">
            <button
              onClick={() => setIsCurrencyDropdownOpen(!isCurrencyDropdownOpen)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white text-xs font-extrabold text-slate-900 border-2 border-slate-200 shadow-md shadow-slate-200/60 cursor-pointer active:scale-95"
              title="Devise d'affichage (135 HTG / 1$)"
            >
              <DollarSign className="w-3.5 h-3.5 text-emerald-600 stroke-[2.5]" />
              <span>{currency}</span>
              <ChevronDown className="w-3 h-3 text-slate-500" />
            </button>

            {isCurrencyDropdownOpen && (
              <div className="absolute right-0 mt-2 w-44 rounded-2xl bg-white border border-slate-200 shadow-xl py-1.5 z-50 text-xs animate-fade-in">
                <button
                  onClick={() => {
                    setCurrency('USD');
                    setIsCurrencyDropdownOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2 ${
                    currency === 'USD' ? 'font-bold text-[#00209F] bg-blue-50' : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span>USD ($ Dollar US)</span>
                  {currency === 'USD' && <Check className="w-3.5 h-3.5" />}
                </button>
                <button
                  onClick={() => {
                    setCurrency('HTG');
                    setIsCurrencyDropdownOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2 ${
                    currency === 'HTG' ? 'font-bold text-[#00209F] bg-blue-50' : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span>HTG (1$ = 135 HTG)</span>
                  {currency === 'HTG' && <Check className="w-3.5 h-3.5" />}
                </button>
              </div>
            )}
          </div>

          {/* Connexion Button - Clean Outline Pill */}
          <button
            onClick={() => setIsLoginModalOpen(true)}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-slate-900 border-2 border-slate-200 text-xs font-extrabold shadow-md shadow-slate-200/60 transition-all active:scale-95 cursor-pointer"
          >
            <span>Connexion</span>
          </button>

          {/* Create Business CTA Button - Solid Red Pill */}
          <button
            onClick={() => {
              setActiveTab('onboarding');
              setAppMode('business');
            }}
            className="px-5 py-2 rounded-full bg-[#D21034] hover:bg-[#b00d2b] text-white text-xs font-bold shadow-xs transition-all active:scale-95 flex items-center gap-1.5 cursor-pointer"
          >
            <span>+ Créer mon compte</span>
          </button>
        </div>

        {/* Auth Login Modal */}
        <LoginModal
          isOpen={isLoginModalOpen}
          onClose={() => setIsLoginModalOpen(false)}
          onGoToRegister={() => {
            setActiveTab('onboarding');
            setAppMode('business');
          }}
        />
      </header>
    );
  }

  // 2. SUPER-ADMIN HEADER
  if (appMode === 'super-admin') {
    return (
      <header className="h-16 bg-slate-900 border-b border-slate-800 px-4 md:px-8 flex items-center justify-between z-30 select-none sticky top-0 shadow-sm text-white font-sans">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-red-600 flex items-center justify-center font-black text-sm">
            SA
          </div>
          <div>
            <span className="font-extrabold text-sm tracking-tight text-white flex items-center gap-2">
              Console Super-Administrateur RKHUB
              <span className="text-[10px] px-2 py-0.5 rounded bg-red-500/20 text-red-400 border border-red-500/30 uppercase font-bold">
                Master Root
              </span>
            </span>
            <p className="text-[10px] text-slate-400">Gestion globale du réseau et des passerelles MonCash/NatCash</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              setAppMode('discovery');
              setActiveTab('dashboard');
            }}
            className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition-colors flex items-center gap-1.5 border border-slate-700"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Quitter Super Admin</span>
          </button>
        </div>
      </header>
    );
  }

  // 3. WORKSPACE (ENTERPRISE) HEADER
  return (
    <header className="h-16 bg-white px-4 md:px-8 flex items-center justify-between z-30 select-none sticky top-0 font-sans">
      {/* Left: Active location and branch switcher */}
      <div className="flex items-center gap-3">
        {business.plan !== 'basic' && (
            <div className="relative">
              <button
                onClick={() => setIsLocationDropdownOpen(!isLocationDropdownOpen)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-transparent hover:bg-slate-50 text-slate-800 text-xs font-bold transition-colors cursor-pointer"
              >
                <span className="max-w-[200px] truncate">{locationFilterId === 'all' ? 'Toutes les succursales' : activeLocation.name}</span>
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </button>

              {isLocationDropdownOpen && (
                <div className="absolute left-0 mt-2 w-64 rounded-2xl bg-white border border-slate-200 shadow-xl py-1.5 z-50 text-xs animate-fade-in">
                  <div className="px-3 py-1.5 font-extrabold text-[10px] text-slate-400 uppercase tracking-wider border-b border-slate-100">
                    Succursales de votre entreprise
                  </div>
                  <button
                    onClick={() => {
                      setLocationFilterId('all');
                      setIsLocationDropdownOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 text-left transition-colors cursor-pointer ${
                      locationFilterId === 'all'
                        ? 'bg-slate-50 text-slate-900 font-bold'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <div>
                      <p className="font-bold text-xs">Toutes les succursales</p>
                      <p className="text-[10px] text-slate-400">Vue d'ensemble de l'entreprise</p>
                    </div>
                    {locationFilterId === 'all' && <Check className="w-3.5 h-3.5 text-slate-500" />}
                  </button>
                  {locations.map((loc) => (
                    <button
                      key={loc.id}
                      onClick={() => {
                        setActiveLocationId(loc.id);
                        setLocationFilterId(loc.id);
                        setIsLocationDropdownOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2 text-left transition-colors cursor-pointer ${
                        locationFilterId === loc.id
                          ? 'bg-slate-50 text-slate-900 font-bold'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <div>
                        <p className="font-bold text-xs">{loc.name}</p>
                        <p className="text-[10px] text-slate-400">{loc.address}</p>
                      </div>
                      {locationFilterId === loc.id && <Check className="w-3.5 h-3.5 text-slate-500" />}
                    </button>
                  ))}
                  <div className="border-t border-slate-100 mt-1 pt-1 px-2">
                    <button
                      onClick={() => {
                        setIsLocationDropdownOpen(false);
                        setActiveTab('multi-store');
                      }}
                      className="w-full flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold text-[11px] transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Gérer mes succursales ERP</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
        )}
      </div>

      {/* Center: Search Command Palette */}
      <div className="flex items-center gap-2 flex-1 max-w-xs mx-4 hidden md:flex">
        <button
          onClick={() => setIsCommandPaletteOpen(true)}
          className="w-full flex items-center justify-between gap-2 px-3 py-1.5 rounded-xl bg-transparent hover:bg-slate-50 text-slate-400 transition-all text-xs font-normal"
        >
          <div className="flex items-center gap-2">
            <Search className="w-3.5 h-3.5 text-slate-400" />
            <span className="truncate">Rechercher produit, commande...</span>
          </div>
          <kbd className="text-[9px] font-bold text-slate-500 px-1.5 py-0.5">
            Ctrl+K
          </kbd>
        </button>
      </div>

      {/* Right: Workspace Actions & Currency */}
      <div className="flex items-center gap-2.5">
        {/* Currency Switcher */}
        <div className="relative">
          <button
            onClick={() => setIsCurrencyDropdownOpen(!isCurrencyDropdownOpen)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-transparent hover:bg-slate-50 text-xs font-bold text-slate-700"
            title="Devise (135 HTG / 1$)"
          >
            <DollarSign className="w-3.5 h-3.5 text-emerald-600" />
            <span>{currency}</span>
            <ChevronDown className="w-3 h-3 text-slate-400" />
          </button>

          {isCurrencyDropdownOpen && (
            <div className="absolute right-0 mt-2 w-44 rounded-2xl bg-white border border-slate-200 shadow-xl py-1.5 z-50 text-xs animate-fade-in">
              <button
                onClick={() => {
                  setCurrency('USD');
                  setIsCurrencyDropdownOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 ${
                  currency === 'USD' ? 'font-bold text-[#00209F] bg-blue-50' : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span>USD ($ Dollar US)</span>
                {currency === 'USD' && <Check className="w-3.5 h-3.5" />}
              </button>
              <button
                onClick={() => {
                  setCurrency('HTG');
                  setIsCurrencyDropdownOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 ${
                  currency === 'HTG' ? 'font-bold text-[#00209F] bg-blue-50' : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span>HTG (1$ = 135 HTG)</span>
                {currency === 'HTG' && <Check className="w-3.5 h-3.5" />}
              </button>
            </div>
          )}
        </div>

        {/* View Live Website Button (Only if published) */}
        {websiteConfig.published && (
          <button
            onClick={() => setActiveTab('website')}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-colors border border-slate-200"
            title="Prévisualiser votre boutique en ligne"
          >
            <Globe className="w-3.5 h-3.5 text-[#00209F]" />
            <span>Voir mon site</span>
          </button>
        )}

        {/* Return to Public Portal Button */}
        <button
          type="button"
          onClick={() => {
            if (!window.confirm('Voulez-vous quitter l’espace de gestion et revenir au portail public ?')) return;
            setAppMode('discovery');
            setActiveTab('dashboard');
          }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-transparent hover:bg-red-50 hover:text-[#D21034] text-slate-600 text-xs font-bold transition-colors"
          title="Retourner à la marketplace publique RKHUB"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span className="hidden md:inline">Portail Public</span>
        </button>
      </div>
    </header>
  );
};
