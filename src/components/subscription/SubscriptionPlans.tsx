'use client';

import React from 'react';
import { useBusiness } from '../../context/BusinessContext';
import {
  CreditCard,
  Check,
  Zap,
  Sparkles,
  ShieldCheck,
  Building,
  DollarSign
} from 'lucide-react';

export const SubscriptionPlans: React.FC = () => {
  const { business, updateBusiness, formatMoney } = useBusiness();

  const plans = [
    {
      id: 'basic',
      name: 'BASIC',
      subtitle: 'Section Website & Gestion (Sans POS)',
      priceUSD: 20,
      features: [
        'Section Website : Site Web sous .ebiznis.ht',
        'Gestion des Clients (Customers)',
        'Paramètres & Espace Admin',
        'Paiements MonCash & NatCash',
        'Sans caisse POS physique ni gestion d’équipe (réservées à Standard)',
      ],
      recommended: false,
    },
    {
      id: 'standard',
      name: 'STANDARD',
      subtitle: 'Section POS + Section Website',
      priceUSD: 40,
      features: [
        'Section POS : Caisse Point de Vente tactile illimitée',
        'Gestion de l’Équipe (Staff, Caissiers & Utilisateurs)',
        'Gestion des Livraisons, Produits, Stocks & Inventaire',
        'Suivi des Dépenses, Paiements & Rapports',
        'Section Website : Tout le plan BASIC inclus',
      ],
      recommended: true,
    },
    {
      id: 'premium',
      name: 'PREMIUM',
      subtitle: 'POS + Website + Multi-Boutiques ERP',
      priceUSD: 70,
      features: [
        'Tout le plan STANDARD inclus (POS + Website)',
        'Multi-Boutiques & Entrepôts ERP (jusqu’à 5 sites)',
        'Score Communautaire e-biznis (847/1000)',
        'CRM Clients & Promotions SMS/WhatsApp',
        'Export comptable et déclarations',
      ],
      recommended: false,
    },
  ];

  return (
    <div className="p-4 md:p-8 space-y-8 max-w-7xl mx-auto animate-fade-in font-sans">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <span className="inline-flex items-center text-xs font-bold text-[#D21034] tracking-wide uppercase">
          Forfaits & Infrastructure ebiznis.ht
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
          Tarification Simple et Transparente
        </h1>
        <p className="text-xs md:text-sm text-slate-500">
          Des forfaits conçus pour accompagner chaque étape de la croissance de votre entreprise en Haïti. Règlement mensuel en USD ou équivalent Gourdes (HTG).
        </p>
      </div>

      {/* Pricing Cards Grid matching public website design */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto items-stretch pt-4">
        {plans.map((plan) => {
          const isCurrent = business.plan === plan.id;

          return (
            <div
              key={plan.id}
              className={`p-6 rounded-[28px] flex flex-col justify-between relative bg-white ${
                plan.recommended
                  ? 'border-2 border-[#D21034] shadow-xl shadow-red-600/15 scale-[1.02] z-10'
                  : 'border-2 border-slate-200 shadow-lg shadow-slate-200/70'
              }`}
            >
              {plan.recommended && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-white text-[#D21034] border-2 border-[#D21034] font-extrabold text-[10px] tracking-wider uppercase shadow-md">
                  Recommandé
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <h3 className="font-extrabold text-lg text-slate-900">{plan.name}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">{plan.subtitle}</p>
                </div>

                <div className="flex items-baseline gap-1">
                  <span className={`text-3xl lg:text-4xl font-extrabold tracking-tight ${plan.recommended ? 'text-[#D21034]' : 'text-slate-900'}`}>
                    {formatMoney(plan.priceUSD)}
                  </span>
                  <span className="text-xs font-medium text-slate-400">/ mois</span>
                </div>

                <div className="pt-4 border-t border-slate-100 space-y-2.5 text-xs">
                  {plan.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <Check className={`w-4 h-4 flex-shrink-0 mt-0.5 ${plan.recommended ? 'text-[#D21034]' : 'text-emerald-600'}`} />
                      <span className="text-slate-600 font-medium leading-tight text-[11px]">
                        {feat}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6">
                {isCurrent ? (
                  <div className="py-2.5 text-center text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl">
                    Forfait Actuel Activé
                  </div>
                ) : (
                  <button
                    onClick={() => updateBusiness({ plan: plan.id as any })}
                    className={`w-full py-2.5 rounded-xl text-xs font-bold transition-all active:scale-95 cursor-pointer ${
                      plan.recommended
                        ? 'bg-[#D21034] hover:bg-[#b00d2b] text-white shadow-md shadow-red-600/20'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
                    }`}
                  >
                    Choisir le plan {plan.name}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
