'use client';

import React from 'react';
import { useBusiness } from '../../context/BusinessContext';
import {
  Check,
  Sparkles,
  ArrowRight
} from 'lucide-react';

export interface PlanConfig {
  id: 'basic' | 'standard' | 'premium' | 'enterprise';
  badge: string;
  badgeClass: string;
  price: number;
  period: string;
  headline: string;
  subrateBoxTitle: string;
  subrateBoxDesc: string;
  features: string[];
  isPopular?: boolean;
  buttonText: string;
}

export const RKHUB_PLANS: PlanConfig[] = [
  {
    id: 'basic',
    badge: 'Basic',
    badgeClass: 'bg-slate-100 text-slate-700 border-slate-200',
    price: 20,
    period: '/ mois',
    headline: 'Site Web E-commerce, Clients & Administration.',
    subrateBoxTitle: 'Section Website & Gestion',
    subrateBoxDesc: 'Sans caisse POS physique ni gestion d’équipe',
    features: [
      'Site Web E-commerce sous .ebiznis.ht',
      'Gestion des Clients (Customers & CRM)',
      'Espace Administration (Admin & Paramètres)',
      'Paiements MonCash & NatCash',
      'Sans caisse POS ni gestion d’équipe (réservées aux plans Standard & Premium)',
    ],
    isPopular: false,
    buttonText: 'Choisir Basic ($20)',
  },
  {
    id: 'standard',
    badge: 'Standard',
    badgeClass: 'bg-red-50 text-[#D21034] border-red-200 font-bold',
    price: 40,
    period: '/ mois',
    headline: 'Caisse POS + site Web (tout le plan Basic inclus).',
    subrateBoxTitle: 'Section POS + Section Website',
    subrateBoxDesc: 'Caisse complète, Gestion d’Équipe & Site Web inclus',
    features: [
      'Caisse Point de Vente (POS) tactile illimitée',
      'Gestion de l’Équipe (Staff & Caissiers)',
      'Livraisons & Dispatch des coursiers en direct',
      'Gestion des Produits, Stocks & Inventaire',
      'Suivi des Dépenses, Paiements & Rapports de caisse',
      'Section Website : Site Web E-commerce inclus (.ebiznis.ht)',
    ],
    isPopular: true,
    buttonText: 'Choisir Standard ($40)',
  },
  {
    id: 'premium',
    badge: 'Premium',
    badgeClass: 'bg-blue-50 text-[#00209F] border-blue-200',
    price: 70,
    period: '/ mois',
    headline: 'Caisse POS + site Web et gestion multi-boutiques ERP.',
    subrateBoxTitle: 'POS + Website + Multi-Boutiques',
    subrateBoxDesc: 'Gestion multi-sites et outils professionnels.',
    features: [
      'Tout ce qui est inclus dans le plan Standard (POS + Website)',
      'Multi-Boutiques & Entrepôts ERP (jusqu’à 5 succursales)',
      'CRM Avancé avec relances SMS & WhatsApp',
      'Catalogue de produits illimité',
      'Export comptable & Audit complet',
    ],
    isPopular: false,
    buttonText: 'Choisir Premium ($70)',
  },
];

interface PricingProps {
  onSelectPlan?: (planId: 'basic' | 'standard' | 'premium' | 'enterprise') => void;
  selectedPlanId?: 'basic' | 'standard' | 'premium' | 'enterprise';
  compactTitle?: boolean;
  hideHeader?: boolean;
}

export const PricingSection: React.FC<PricingProps> = ({
  onSelectPlan,
  selectedPlanId,
  compactTitle = false,
  hideHeader = false,
}) => {
  const { setActiveTab, setAppMode, currency, formatMoney } = useBusiness();

  const handleChoosePlan = (planId: 'basic' | 'standard' | 'premium' | 'enterprise') => {
    if (onSelectPlan) {
      onSelectPlan(planId);
    } else {
      setActiveTab('onboarding');
      setAppMode('business');
    }
  };

  return (
    <div className="space-y-10 max-w-7xl mx-auto w-full animate-fade-in font-sans">
      {/* Unified Header */}
      {!hideHeader && (!compactTitle ? (
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
            <span className="text-[#D21034] block">Digitalisez votre entreprise.</span>
            <span className="text-slate-900 block">Propulsez votre business en Haïti.</span>
          </h2>
        </div>
      ) : (
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            <span className="text-[#D21034]">Sélectionnez le forfait</span> pour votre entreprise
          </h2>
          <p className="text-xs text-slate-500">
            Faites évoluer votre forfait à tout moment selon la croissance de votre activité.
          </p>
        </div>
      ))}

      {/* 3 Unified SaaS Cards with Red Accents and White Recommended Badge */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch pt-4 max-w-5xl mx-auto">
        {RKHUB_PLANS.map((plan) => {
          const isSelected = selectedPlanId ? selectedPlanId === plan.id : plan.isPopular;

          return (
            <div
              key={plan.id}
              onClick={() => handleChoosePlan(plan.id)}
              className={`rounded-[28px] p-6 flex flex-col justify-between cursor-pointer relative bg-white ${
                plan.isPopular
                  ? 'border-2 border-[#D21034] shadow-xl shadow-red-600/15 scale-[1.02] z-10'
                  : isSelected
                  ? 'border-2 border-[#D21034] shadow-lg shadow-slate-200/70'
                  : 'border-2 border-slate-200 shadow-lg shadow-slate-200/70'
              }`}
            >
              {/* WHITE RECOMMANDÉ BADGE */}
              {plan.isPopular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-white text-[#D21034] border-2 border-[#D21034] font-extrabold text-[10px] tracking-wider uppercase shadow-md flex items-center">
                  Recommandé
                </div>
              )}

              <div className="space-y-5">
                {/* Plan Name & Price */}
                <div>
                  <h3 className="text-base font-extrabold text-slate-900">
                    {plan.badge}
                  </h3>

                  <div className="flex items-baseline gap-1 mt-2.5">
                    <span className="text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900">
                      {formatMoney(plan.price)}
                    </span>
                    <span className="text-xs font-medium text-slate-400">{plan.period}</span>
                  </div>

                  <p className="text-xs text-slate-500 mt-2 leading-relaxed font-normal">
                    {plan.headline}
                  </p>
                </div>

                {/* Sub-rate Callout Box with Red Accents */}
                <div className={`p-3 rounded-2xl border ${
                  plan.isPopular
                    ? 'bg-red-50/50 border-red-100'
                    : 'bg-slate-50 border-slate-100'
                }`}>
                  <p className="font-extrabold text-[11px] text-slate-900 truncate">{plan.subrateBoxTitle}</p>
                  <p className="text-[10px] text-slate-400 truncate">{plan.subrateBoxDesc}</p>
                </div>

                {/* Feature Checklist */}
                <div className="space-y-2.5 pt-1 text-xs">
                  {plan.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <div className={`w-3.5 h-3.5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                        plan.isPopular ? 'text-[#D21034]' : 'text-slate-400'
                      }`}>
                        <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                      </div>
                      <span className="text-slate-600 font-medium leading-tight text-[11px]">
                        {feat}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button: Solid Red on recommended, clean on others */}
              <div className="pt-6">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleChoosePlan(plan.id);
                  }}
                  className={`w-full py-3 rounded-2xl font-bold text-xs transition-all duration-200 flex items-center justify-center gap-1.5 active:scale-95 ${
                    plan.isPopular
                      ? 'bg-[#D21034] hover:bg-[#b00d2b] text-white shadow-md shadow-red-600/25'
                      : isSelected
                      ? 'bg-[#D21034] text-white'
                      : 'bg-slate-100 hover:bg-[#D21034] hover:text-white text-slate-800'
                  }`}
                >
                  <span>Choisir {plan.badge} ({formatMoney(plan.price)})</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
