'use client';

import React, { useState, useRef } from 'react';
import { useBusiness } from '../../context/BusinessContext';
import {
  Building2,
  BadgeCheck,
  MapPin,
  Phone,
  Mail,
  Globe,
  Clock,
  Camera,
  CheckCircle2,
  Sparkles,
  ExternalLink,
  Save,
  Share2,
  Plus,
  Upload
} from 'lucide-react';

export const BusinessProfileView: React.FC = () => {
  const { business, updateBusiness, setActiveTab } = useBusiness();
  const logoInputRef = useRef<HTMLInputElement>(null);

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      alert('Veuillez sélectionner une image de moins de 5 Mo');
      return;
    }

    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('folder', 'logos');
      const res = await fetch('/api/upload', { method: 'POST', body: formData });
      const data = await res.json();
      if (res.ok && data.url) {
        updateBusiness({ logo: data.url });
      } else {
        alert(data.error || 'Erreur lors du téléversement du logo sur Supabase.');
      }
    } catch {
      alert('Impossible de téléverser le logo sur Supabase.');
    }
  };

  const [name, setName] = useState(business.name);
  const [legalName, setLegalName] = useState(business.legalName);
  const [tagline, setTagline] = useState(business.tagline);
  const [description, setDescription] = useState(business.description);
  const [phone, setPhone] = useState(business.phone);
  const [whatsapp, setWhatsapp] = useState(business.whatsapp);
  const [email, setEmail] = useState(business.email);
  const [address, setAddress] = useState(business.address);
  const [commune, setCommune] = useState(business.commune);
  const [category, setCategory] = useState(business.category);
  const [customDomain, setCustomDomain] = useState(business.customDomain || '');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateBusiness({
      name,
      legalName,
      tagline,
      description,
      phone,
      whatsapp,
      email,
      address,
      commune,
      category,
      customDomain,
      completionPercentage: 92,
    });
  };

  return (
    <div className="p-4 md:p-8 space-y-8 max-w-6xl mx-auto animate-fade-in">
      {/* Header & Completion Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Profil Entreprise & Identité
            </h1>
            {business.isVerified && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20">
                <BadgeCheck className="w-4 h-4" /> ebiznis.ht Vérifié
              </span>
            )}
          </div>
          <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Gérez l'identité publique, les coordonnées et la réputation numérique de votre entreprise en Haïti.
          </p>
        </div>

        <div className="flex items-center gap-3">
<button
            onClick={handleSave}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#D21034] hover:bg-[#b00d2b] text-white text-xs font-bold shadow-sm transition-all"
          >
            <Save className="w-4 h-4" />
            Enregistrer
          </button>
        </div>
      </div>

      {/* Completion Progress Card */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-rkhub-900 via-slate-900 to-navy-900 text-white border border-slate-800 shadow-elevated flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-1.5 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <h3 className="font-bold text-sm text-white">
              Votre profil est complété à {business.completionPercentage}%
            </h3>
          </div>
          <p className="text-xs text-slate-300">
            Un profil vérifié à 100% augmente la conversion de vos ventes de +45% sur la Marketplace Haïti.
          </p>
        </div>

        <div className="w-full md:w-64 space-y-2">
          <div className="h-2.5 w-full bg-slate-800 rounded-full overflow-hidden border border-slate-700">
            <div
              className="h-full bg-gradient-to-r from-rkhub-500 to-cyan-400 rounded-full transition-all duration-500"
              style={{ width: `${business.completionPercentage}%` }}
            />
          </div>
          <div className="flex justify-between text-[11px] text-slate-400 font-semibold">
            <span>Score actuel : {business.completionPercentage}%</span>
            <span className="text-cyan-400">Objectif : 100%</span>
          </div>
        </div>
      </div>

      {/* 2-Column Grid: Form & Live Preview Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Cols: Form */}
        <form onSubmit={handleSave} className="lg:col-span-2 space-y-6">
          {/* Basic Info */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-card space-y-5">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
              Informations Générales & Photo
            </h3>

            {/* Photo / Logo Upload Box with '+' */}
            <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <input
                type="file"
                ref={logoInputRef}
                onChange={handleLogoUpload}
                accept="image/*"
                className="hidden"
              />

              <div
                onClick={() => logoInputRef.current?.click()}
                className="relative w-16 h-16 rounded-2xl border-2 border-dashed border-slate-300 hover:border-[#00209F] bg-white flex items-center justify-center flex-shrink-0 cursor-pointer overflow-hidden transition-all group/avatar shadow-xs"
                title="Cliquer pour uploader une photo"
              >
                {business.logo ? (
                  <>
                    <img
                      src={business.logo}
                      alt={business.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-slate-950/50 opacity-0 group-hover/avatar:opacity-100 transition-opacity flex items-center justify-center text-white">
                      <Plus className="w-5 h-5" />
                    </div>
                  </>
                ) : (
                  <div className="flex flex-col items-center justify-center text-slate-400 group-hover/avatar:text-[#00209F]">
                    <Plus className="w-6 h-6" />
                  </div>
                )}
              </div>

              <div className="flex-1 min-w-0 space-y-1">
                <p className="font-bold text-xs text-slate-900">Photo / Logo de l'entreprise</p>
                <p className="text-[11px] text-slate-500">
                  PNG, JPG ou WebP (max 5 Mo). Cliquez sur le bouton <strong className="text-slate-700">+</strong> pour changer votre photo.
                </p>
                <button
                  type="button"
                  onClick={() => logoInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-xs font-bold text-slate-700 transition-colors shadow-2xs mt-1"
                >
                  <Plus className="w-3.5 h-3.5 text-[#00209F]" />
                  <span>Uploader une photo</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Nom commercial
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-white outline-none focus:border-rkhub-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Raison Sociale Légale (NIF / Statuts)
                </label>
                <input
                  type="text"
                  value={legalName}
                  onChange={(e) => setLegalName(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-white outline-none focus:border-rkhub-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Secteur d'activité
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-white outline-none"
                >
                  <option>Technologie & Électronique</option>
                  <option>Énergie Solaire</option>
                  <option>Mode & Prêt-à-porter</option>
                  <option>Supermarché & Épicerie</option>
                  <option>Restaurant & Bar</option>
                  <option>Santé & Cosmétiques</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Slogan d'accroche
                </label>
                <input
                  type="text"
                  value={tagline}
                  onChange={(e) => setTagline(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-white outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Description de l'entreprise
              </label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-white outline-none resize-none"
              />
            </div>
          </div>

          {/* Contact & Location in Haiti */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-card space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
              Coordonnées & Emplacement en Haïti
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Téléphone Principal
                </label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-white outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  WhatsApp Commercial
                </label>
                <input
                  type="text"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-white outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Email Professionnel
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-white outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Adresse physique
                </label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-white outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Commune
                </label>
                <select
                  value={commune}
                  onChange={(e) => setCommune(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-white outline-none"
                >
                  <option>Pétion-Ville</option>
                  <option>Delmas</option>
                  <option>Port-au-Prince</option>
                  <option>Cap-Haïtien</option>
                  <option>Tabarre</option>
                  <option>Carrefour</option>
                  <option>Jacmel</option>
                </select>
              </div>
            </div>
          </div>
        </form>

        {/* Right Col: Live Card Preview on RKHUB Directory */}
        <div className="space-y-4">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            Aperçu Carte Publique ebiznis.ht
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-card">
            {/* Cover image */}
            <div className="h-28 relative">
              <img src={business.coverImage} alt={business.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent" />
            </div>

            {/* Business Logo & Info */}
            <div className="p-4 relative">
              <div className="flex items-end justify-between -mt-10 mb-3">
                <img
                  src={business.logo}
                  alt={business.name}
                  className="w-16 h-16 rounded-2xl object-cover ring-4 ring-white dark:ring-slate-900 shadow-md bg-white"
                />
                <span className="text-[10px] font-bold px-2 py-1 rounded-md bg-rkhub-50 dark:bg-rkhub-950/40 text-rkhub-600 dark:text-rkhub-400 border border-rkhub-500/20">
                  {business.category}
                </span>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-1.5">
                  <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">{name}</h4>
                  {business.isVerified && <BadgeCheck className="w-4 h-4 text-cyan-500" />}
                </div>
                <p className="text-xs text-slate-500 line-clamp-2">{tagline}</p>
              </div>

              {/* Badges & Location */}
              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 space-y-2 text-xs text-slate-600 dark:text-slate-300">
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-rose-500 flex-shrink-0" />
                  <span className="truncate">{address}, {commune}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                  <span>{phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="w-3.5 h-3.5 text-blue-500 flex-shrink-0" />
                  <span className="text-rkhub-600 font-medium truncate">{business.websiteUrl}</span>
                </div>
              </div>

              {/* Community score badge */}
              <div className="mt-4 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Community Score</span>
                  <div className="flex items-center gap-1">
                    <span className="font-extrabold text-sm text-slate-900 dark:text-white">{business.communityScore}</span>
                    <span className="text-[10px] text-slate-400">/ 1000</span>
                  </div>
                </div>
                <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded">
                  ★ 4.8 / 5
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
