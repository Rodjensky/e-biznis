'use client';

import React from 'react';
import { useBusiness } from '../../context/BusinessContext';
import {
  ShieldAlert,
  Building,
  Users,
  DollarSign,
  Lock,
  BadgeCheck,
  AlertCircle,
  FileCheck,
  ShieldCheck
} from 'lucide-react';

export const SuperAdminPlatform: React.FC = () => {
  const { formatMoney } = useBusiness();

  const platformBusinesses = [
    { name: 'Technozi Haiti', category: 'High-Tech & Solaire', commune: 'Pétion-Ville', plan: 'PREMIUM', status: 'Vérifié', mrr: 70 },
    { name: 'Haïti Clean Solar Tech', category: 'Énergie Solaire', commune: 'Delmas', plan: 'ENTERPRISE', status: 'Vérifié', mrr: 150 },
    { name: 'Caraïbes Distribution', category: 'Informatique', commune: 'Cap-Haïtien', plan: 'STANDARD', status: 'Vérifié', mrr: 40 },
    { name: 'Boutique Belle Époque', category: 'Mode & Beauté', commune: 'Pétion-Ville', plan: 'BASIC', status: 'En attente', mrr: 20 },
    { name: 'Supermarché Express Tabarre', category: 'Alimentation', commune: 'Tabarre', plan: 'PREMIUM', status: 'Vérifié', mrr: 70 },
  ];

  return (
    <div className="p-4 md:p-8 space-y-8 max-w-7xl mx-auto animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
            Console Super Admin RKHUB Haïti
          </h1>
          <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Gouvernance de la plateforme, réseau des entreprises, validation des badges et sécurité de l'écosystème.
          </p>
        </div>
      </div>

      {/* Security Isolation Notice */}
      <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-800 dark:text-amber-300 flex items-start gap-3">
        <Lock className="w-5 h-5 flex-shrink-0 text-amber-500 mt-0.5" />
        <div className="space-y-1">
          <p className="font-bold">Protocole de Confidentialité Commerciale RKHUB :</p>
          <p>
            L'administration de la plateforme n'a <strong>PAS</strong> d'accès libre aux fichiers clients privés, paniers ou détails commerciaux sensibles des entreprises hébergées. Les données sont isolées par clé de chiffrement entreprise.
          </p>
        </div>
      </div>

      {/* Platform KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-card">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Entreprises Actives</span>
          <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">342 entreprises</h3>
          <p className="text-[11px] text-slate-400 mt-1">Sur 8 départements d'Haïti</p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-card">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Volume Transigé (30j)</span>
          <h3 className="text-2xl font-extrabold text-emerald-600 mt-1">{formatMoney(684500)}</h3>
          <p className="text-[11px] text-slate-400 mt-1">MonCash, NatCash & Cartes</p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-card">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Badges Vérifiés Délivrés</span>
          <h3 className="text-2xl font-extrabold text-cyan-600 mt-1">288 vérifiées</h3>
          <p className="text-[11px] text-slate-400 mt-1">Audit de conformité 100%</p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-card">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Taux de Litige Réseau</span>
          <h3 className="text-2xl font-extrabold text-blue-600 mt-1">0.04 %</h3>
          <p className="text-[11px] text-slate-400 mt-1">Excellente sécurité financière</p>
        </div>
      </div>

      {/* Directory of Businesses Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-card overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-slate-800">
          <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
            Répertoire des Entreprises Hébergées
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="text-slate-400 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-850">
                <th className="py-3.5 px-4 font-semibold">Entreprise</th>
                <th className="py-3.5 px-4 font-semibold">Secteur</th>
                <th className="py-3.5 px-4 font-semibold">Commune</th>
                <th className="py-3.5 px-4 font-semibold">Plan SaaS</th>
                <th className="py-3.5 px-4 font-semibold">Statut Certification</th>
                <th className="py-3.5 px-4 font-semibold text-right">MRR</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
              {platformBusinesses.map((b, idx) => (
                <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                  <td className="py-3 px-4 font-bold text-slate-900 dark:text-white">{b.name}</td>
                  <td className="py-3 px-4 text-slate-600 dark:text-slate-300">{b.category}</td>
                  <td className="py-3 px-4 text-slate-500">{b.commune}</td>
                  <td className="py-3 px-4">
                    <span className="font-semibold text-rkhub-600">{b.plan}</span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-cyan-600 bg-cyan-50 dark:bg-cyan-950/40 px-2 py-0.5 rounded-full">
                      <BadgeCheck className="w-3.5 h-3.5" /> {b.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right font-extrabold text-slate-900 dark:text-white">
                    ${b.mrr}/mois
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
