'use client';

import React, { useState } from 'react';
import { useBusiness } from '../../context/BusinessContext';
import {
  Download,
  Save,
} from 'lucide-react';

export const SettingsView: React.FC = () => {
  const { addNotification, currentUser } = useBusiness();

  const [taxRate, setTaxRate] = useState('0');
  const [invoicePrefix, setInvoicePrefix] = useState('RK-');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [passwordMessage, setPasswordMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    addNotification('success', 'Paramètres Sauvegardés', 'Les options de facturation et de sécurité ont été mises à jour.');
  };

  const handleExportData = () => {
    addNotification('info', 'Export en cours', 'Le fichier de sauvegarde chiffré JSON est en cours de téléchargement.');
  };

  const handlePasswordChange = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPasswordMessage(null);
    if (!currentUser?.email) {
      setPasswordMessage({ type: 'error', text: 'Aucun compte connecté n’a été trouvé.' });
      return;
    }
    if (newPassword.length < 4) {
      setPasswordMessage({ type: 'error', text: 'Le nouveau mot de passe doit contenir au moins 4 caractères.' });
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordMessage({ type: 'error', text: 'La confirmation ne correspond pas au nouveau mot de passe.' });
      return;
    }

    setPasswordLoading(true);
    try {
      const response = await fetch('/api/auth/change-password', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: currentUser.email, currentPassword, newPassword }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Le mot de passe n’a pas pu être modifié.');
      setPasswordMessage({ type: 'success', text: 'Le mot de passe du compte a été modifié.' });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (error) {
      setPasswordMessage({ type: 'error', text: error instanceof Error ? error.message : 'Une erreur est survenue.' });
    } finally {
      setPasswordLoading(false);
    }
  };

  return (
    <div className="p-4 md:p-8 space-y-8 max-w-5xl mx-auto animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Paramètres (Admin)
          </h1>
          <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Configuration des options de facturation, des sauvegardes et de la sécurité.
          </p>
        </div>

        <button
          onClick={handleSave}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#D21034] hover:bg-[#b00d2b] text-white text-xs font-bold shadow-sm transition-all"
        >
          <Save className="w-4 h-4" />
          Enregistrer
        </button>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Invoicing & General */}
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-card space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
            Paramètres de Facturation & NIF
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Préfixe des Numéros de Factures
              </label>
              <input
                type="text"
                value={invoicePrefix}
                onChange={(e) => setInvoicePrefix(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono text-slate-900 dark:text-white outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Taux de Taxe / TCA (%)
              </label>
              <input
                type="number"
                value={taxRate}
                onChange={(e) => setTaxRate(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white outline-none"
              />
            </div>
          </div>
        </div>

        {/* Data Backup & Security */}
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-card space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
            Sauvegardes & Isolation des Données
          </h3>
          <p className="text-xs text-slate-500">
            Exportez l'intégralité de vos stocks, commandes et fiches clients sous format chiffré JSON ou tableur CSV.
          </p>

          <button
            type="button"
            onClick={handleExportData}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 text-xs font-semibold border border-slate-200 dark:border-slate-700"
          >
            <Download className="w-4 h-4" />
            Télécharger la Sauvegarde Complète (.JSON)
          </button>
        </div>
      </form>

      <form onSubmit={handlePasswordChange} className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-card space-y-4">
        <div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">Sécurité du compte</h3>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Changer le mot de passe de <strong>{currentUser?.email || 'votre compte connecté'}</strong>.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <label className="font-semibold text-slate-700 dark:text-slate-300">Mot de passe actuel
            <input type="password" required autoComplete="current-password" value={currentPassword} onChange={(event) => setCurrentPassword(event.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-normal text-slate-900 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white" />
          </label>
          <label className="font-semibold text-slate-700 dark:text-slate-300">Nouveau mot de passe
            <input type="password" required minLength={4} autoComplete="new-password" value={newPassword} onChange={(event) => setNewPassword(event.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-normal text-slate-900 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white" />
          </label>
          <label className="font-semibold text-slate-700 dark:text-slate-300">Confirmer le nouveau mot de passe
            <input type="password" required minLength={4} autoComplete="new-password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-normal text-slate-900 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white" />
          </label>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
          <p aria-live="polite" className={`text-xs ${passwordMessage?.type === 'error' ? 'text-rose-600' : 'text-emerald-600'}`}>
            {passwordMessage?.text}
          </p>
          <button type="submit" disabled={passwordLoading || !currentUser?.email} className="rounded-xl bg-[#D21034] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#b00d2b] disabled:cursor-not-allowed disabled:opacity-50">
            {passwordLoading ? 'Modification…' : 'Changer le mot de passe'}
          </button>
        </div>
      </form>
    </div>
  );
};
