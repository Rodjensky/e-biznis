'use client';

import React from 'react';
import { useBusiness } from '../../context/BusinessContext';
import {
  ShieldCheck,
  TrendingUp,
  Star,
  CheckCircle2,
  Clock,
  Award,
  AlertCircle,
  HelpCircle,
  Sparkles
} from 'lucide-react';

export const GlobalCommunityScore: React.FC = () => {
  const { business } = useBusiness();

  const scoreFactors = [
    { name: 'Volume des Ventes & Transactions', score: 92, weight: '20%', desc: '128 commandes régulières traitées ce mois-ci' },
    { name: 'Taux de Croissance Commerciale', score: 88, weight: '15%', desc: '+18.4% de progression par rapport au mois dernier' },
    { name: 'Régularité de l’Activité', score: 95, weight: '10%', desc: 'Ouverture quotidienne de caisse et site web actif' },
    { name: 'Avis & Témoignages Clients', score: 96, weight: '15%', desc: 'Note moyenne de 4.8 / 5 sur 142 évaluations certifiées' },
    { name: 'Fiabilité & Délais de Livraison', score: 90, weight: '15%', desc: '98% des courses livrées en moins de 60 minutes' },
    { name: 'Satisfaction & Récurrence', score: 84, weight: '10%', desc: '84% de clients récurrents fidélisés' },
    { name: 'Gestion des Litiges & SAV', score: 100, weight: '5%', desc: 'Zéro contestation ou réclamation non résolue' },
    { name: 'Ancienneté sur le Réseau', score: 75, weight: '5%', desc: 'Membre actif depuis 2 ans et 4 mois' },
    { name: 'Conformité & Charte Éthique', score: 100, weight: '5%', desc: 'Charte anti-fraude et authenticité signée' },
  ];

  return (
    <div className="p-4 md:p-8 space-y-8 max-w-5xl mx-auto animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
            Global Community Score
          </h1>
          <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Indice de confiance et de réputation commerciale basé sur la performance et l'excellence du service.
          </p>
        </div>
      </div>

      {/* Main Dial & High-Level Summary */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-slate-900 via-navy-900 to-slate-950 text-white border border-slate-800 shadow-elevated flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
          {/* Circular dial simulation */}
          <div className="relative w-36 h-36 flex items-center justify-center flex-shrink-0">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
              <circle
                cx="60"
                cy="60"
                r="50"
                fill="none"
                stroke="#1e293b"
                strokeWidth="10"
              />
              <circle
                cx="60"
                cy="60"
                r="50"
                fill="none"
                stroke="#06b6d4"
                strokeWidth="10"
                strokeDasharray="314"
                strokeDashoffset={314 * (1 - business.communityScore / 1000)}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="text-3xl font-black text-white">{business.communityScore}</span>
              <span className="text-[10px] text-cyan-400 font-bold uppercase tracking-wider">/ 1000</span>
            </div>
          </div>

          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
              <Award className="w-4 h-4" /> Rang : Niveau Or (Excellence Recommandée)
            </div>
            <h2 className="text-xl md:text-2xl font-bold">{business.name}</h2>
            <p className="text-xs text-slate-300 max-w-md leading-relaxed">
              Votre score de <strong>847/1000</strong> vous place dans le top 5% des entreprises les plus fiables de la région Ouest sur le réseau ebiznis.ht.
            </p>
          </div>
        </div>

        <div className="w-full md:w-auto p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60 text-xs space-y-2 flex-shrink-0">
          <div className="flex justify-between gap-6">
            <span className="text-slate-400">Fiabilité Livraison :</span>
            <span className="font-bold text-emerald-400">99.1%</span>
          </div>
          <div className="flex justify-between gap-6">
            <span className="text-slate-400">Satisfaction Globale :</span>
            <span className="font-bold text-cyan-400">4.8 / 5 ★</span>
          </div>
          <div className="flex justify-between gap-6">
            <span className="text-slate-400">Paiements MonCash :</span>
            <span className="font-bold text-white">Sécurisés 100%</span>
          </div>
        </div>
      </div>

      {/* 9-Factor Detailed Breakdown */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-card space-y-4">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
          Ventilation des 9 Piliers de Confiance
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {scoreFactors.map((f, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-900 dark:text-white">{f.name}</span>
                <span className="font-mono font-bold text-cyan-600 dark:text-cyan-400">{f.score} %</span>
              </div>

              <div className="h-2 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-rkhub-500 to-cyan-400 rounded-full"
                  style={{ width: `${f.score}%` }}
                />
              </div>

              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
