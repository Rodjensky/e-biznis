'use client';

import React, { useState } from 'react';
import { useBusiness } from '../../context/BusinessContext';
import { Building, MapPin, Phone, Plus, Store, CheckCircle2, Trash2, X } from 'lucide-react';
import { BusinessLocation } from '../../types';

const emptyForm = { name: '', address: '', commune: '', phone: '', managerName: '' };

export const MultiStoreManager: React.FC = () => {
  const { business, locations, activeLocationId, setActiveLocationId, addLocation, deleteLocation } = useBusiness();
  const [isAddLocationOpen, setIsAddLocationOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [isSaving, setIsSaving] = useState(false);
  const maxLocations = business.plan === 'premium' || business.plan === 'enterprise' ? 4 : 2;
  const canAdd = locations.length < maxLocations;

  const handleAdd = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!canAdd || isSaving) return;
    setIsSaving(true);
    try {
      const success = await addLocation({ ...form, type: 'store', isActive: true, stockCount: 0 });
      if (success) {
        setForm(emptyForm);
        setIsAddLocationOpen(false);
      }
    } catch {
      // The context reports API errors through the workspace notification system.
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-4 animate-fade-in md:p-6">
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">Succursales</h1>
          <p className="text-sm text-slate-500 mt-1">Gérez les points de vente de {business.name}.</p>
          <p className="text-xs font-semibold text-slate-500 mt-2">{locations.length} / {maxLocations} succursales · Forfait {business.plan === 'premium' || business.plan === 'enterprise' ? 'Premium' : 'Standard'}</p>
        </div>
        <button disabled={!canAdd} onClick={() => setIsAddLocationOpen(true)} className="flex items-center justify-center gap-2 rounded-xl bg-[#D21034] px-4 py-2.5 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#b00d2b] disabled:cursor-not-allowed disabled:bg-slate-300">
          <Plus className="w-4 h-4" /> Ajouter une succursale
        </button>
      </div>

      {!canAdd && <p className="p-4 rounded-xl bg-amber-50 text-amber-800 text-sm">La limite de {maxLocations} succursales de votre forfait est atteinte.</p>}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-3">
        {locations.map((loc: BusinessLocation) => {
          const isActive = loc.id === activeLocationId;
          return <div key={loc.id} className={`flex max-w-[560px] flex-col justify-between gap-4 rounded-2xl border p-5 ${isActive ? 'border-rose-200 shadow-sm' : 'border-slate-200 shadow-sm'}`}>
            <div className="space-y-3.5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3"><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600"><Store className="h-5 w-5" /></div><div className="min-w-0"><h3 className="truncate text-sm font-bold text-slate-900">{loc.name}</h3><span className="mt-1 inline-flex rounded bg-slate-100 px-2 py-0.5 text-[9px] font-bold uppercase text-slate-600">Succursale</span></div></div>
                {isActive && <span className="flex shrink-0 items-center gap-1 text-[11px] font-bold text-emerald-700"><CheckCircle2 className="h-3.5 w-3.5" /> Active</span>}
              </div>
              <div className="space-y-2 text-[13px] text-slate-600">
                <div className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" /><span>{loc.address}{loc.commune ? `, ${loc.commune}` : ''}</span></div>
                {loc.phone && <div className="flex items-center gap-2"><Phone className="h-4 w-4 shrink-0 text-emerald-500" /><span>{loc.phone}</span></div>}
                {loc.managerName && <div className="flex items-center gap-2"><Building className="h-4 w-4 shrink-0 text-slate-400" /><span>Responsable : <strong className="font-semibold text-slate-700">{loc.managerName}</strong></span></div>}
              </div>
            </div>
            <div className="flex gap-2">
              <button disabled={isActive} onClick={() => setActiveLocationId(loc.id)} className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-[#D21034] hover:text-white disabled:bg-emerald-50 disabled:text-emerald-700 text-slate-700 text-xs font-bold transition-colors">{isActive ? 'Succursale sélectionnée' : 'Sélectionner'}</button>
              {locations.length > 1 && <button aria-label={`Supprimer ${loc.name}`} onClick={() => { if (window.confirm(`Supprimer la succursale « ${loc.name} » ?`)) void deleteLocation(loc.id); }} className="px-3 py-2.5 rounded-xl border border-slate-200 text-slate-500 hover:bg-red-50 hover:text-red-600"><Trash2 className="w-4 h-4" /></button>}
            </div>
          </div>;
        })}
      </div>

      {isAddLocationOpen && <div className="fixed inset-0 z-50 bg-slate-950/60 p-4 flex items-center justify-center" onMouseDown={(event) => { if (event.target === event.currentTarget) setIsAddLocationOpen(false); }}>
        <form onSubmit={handleAdd} className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl space-y-4">
          <div className="flex items-center justify-between"><div><h2 className="text-xl font-extrabold text-slate-900">Nouvelle succursale</h2><p className="text-sm text-slate-500">Ajoutez un point de vente à votre entreprise.</p></div><button type="button" aria-label="Fermer" onClick={() => setIsAddLocationOpen(false)}><X className="w-5 h-5" /></button></div>
          {([['name', 'Nom de la succursale'], ['address', 'Adresse'], ['commune', 'Commune'], ['phone', 'Téléphone'], ['managerName', 'Nom du responsable']] as const).map(([key, label]) => <label key={key} className="block text-sm font-semibold text-slate-700">{label}<input required={key === 'name' || key === 'address'} value={form[key]} onChange={(event) => setForm((prev) => ({ ...prev, [key]: event.target.value }))} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-rose-500" /></label>)}
          <button disabled={isSaving} className="w-full rounded-xl bg-[#D21034] px-4 py-3 text-sm font-bold text-white disabled:opacity-60">{isSaving ? 'Enregistrement…' : 'Enregistrer la succursale'}</button>
        </form>
      </div>}
    </div>
  );
};
