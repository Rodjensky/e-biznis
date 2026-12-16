'use client';

import React, { useState, useRef } from 'react';
import { useBusiness } from '../../context/BusinessContext';
import { PricingSection, RKHUB_PLANS } from '../pricing/PricingSection';
import { HAITI_BUSINESS_CATEGORIES, HAITI_DEPARTMENTS } from '../../data/discoveryData';
import {
  Building2,
  Globe,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Check,
  Mail,
  Lock,
  Phone,
  MapPin,
  Plus,
  Camera,
  Upload,
  CreditCard,
  ShieldCheck,
  CheckCircle2,
  HelpCircle,
  Loader2,
  Eye,
  EyeOff
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const OnboardingWizard: React.FC<{ initialPlan?: 'basic' | 'standard' | 'premium' | 'enterprise' }> = ({
  initialPlan = 'standard',
}) => {
  const { switchBusiness, setCurrentUser, completeOnboarding, setAppMode, setActiveTab, formatMoney, currency } = useBusiness();

  const [step, setStep] = useState<number>(1);
  const [selectedPlan, setSelectedPlan] = useState<'basic' | 'standard' | 'premium' | 'enterprise'>(initialPlan);

  // Business Identity & Login credentials
  const [bizName, setBizName] = useState('');
  const [bizLogo, setBizLogo] = useState<string>('');
  const [bizEmail, setBizEmail] = useState('');
  const [bizPassword, setBizPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [bizTagline, setBizTagline] = useState('');
  const [bizCategory, setBizCategory] = useState(HAITI_BUSINESS_CATEGORIES[0]);
  const [bizDepartment, setBizDepartment] = useState('Ouest');
  const [bizCommune, setBizCommune] = useState('Pétion-Ville');
  const [bizAddress, setBizAddress] = useState('');
  const [subdomain, setSubdomain] = useState('');

  // Contacts & Billing
  const [bizPhone, setBizPhone] = useState('+509 ');
  const [bizWhatsapp, setBizWhatsapp] = useState('+509 ');
  const [billingMethod, setBillingMethod] = useState<'moncash' | 'natcash'>('moncash');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const logoInputRef = useRef<HTMLInputElement>(null);

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      alert('Veuillez choisir une image de moins de 5 Mo');
      return;
    }

    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('folder', 'logos');
      const res = await fetch('/api/upload', { method: 'POST', body: formData });
      const data = await res.json();
      if (res.ok && data.url) {
        setBizLogo(data.url);
      } else {
        setErrorMessage(data.error || 'Erreur lors du téléversement du logo sur Supabase.');
      }
    } catch {
      setErrorMessage('Impossible de téléverser le logo sur Supabase.');
    }
  };

  const handleGoBackToPortal = () => {
    setAppMode('discovery');
    setActiveTab('dashboard');
  };

  const currentPlanConfig = RKHUB_PLANS.find((p) => p.id === selectedPlan) || RKHUB_PLANS[1];

  const handleStep1Submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bizName.trim()) {
      setErrorMessage("Veuillez renseigner le nom commercial de l'entreprise.");
      return;
    }
    if (!bizEmail.trim()) {
      setErrorMessage("Veuillez renseigner l'email de connexion.");
      return;
    }
    if (!bizPassword.trim() || bizPassword.length < 4) {
      setErrorMessage('Le mot de passe doit contenir au moins 4 caractères.');
      return;
    }
    setErrorMessage('');
    setStep(2);
  };

  const handleFinishRegistration = async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    setErrorMessage('');

    const finalName = bizName.trim() || 'Mon Entreprise';
    const finalSlug =
      subdomain.trim() ||
      finalName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
    const finalEmail = bizEmail.trim() || `contact@${finalSlug}.ht`;
    const finalPhone = bizPhone.length > 5 ? bizPhone : '+509 3800-0000';
    const finalWhatsapp = bizWhatsapp.length > 5 ? bizWhatsapp : finalPhone;

    const payload = {
      name: finalName,
      legalName: `${finalName} S.A.`,
      tagline: bizTagline || `Entreprise certifiée sur le réseau e-biznis Haïti`,
      description: `Espace commercial et professionnel de ${finalName} en Haïti.`,
      category: bizCategory,
      department: bizDepartment,
      commune: bizCommune,
      address: bizAddress.trim() || `${bizCommune}, Haïti`,
      phone: finalPhone,
      whatsapp: finalWhatsapp,
      email: finalEmail,
      password: bizPassword || 'ebiznis2026',
      slug: finalSlug,
      websiteUrl: `https://${finalSlug}.ebiznis.ht`,
      plan: selectedPlan,
      billingMethod,
      moncashPhone: billingMethod === 'moncash' ? finalPhone : undefined,
      natcashPhone: billingMethod === 'natcash' ? finalPhone : undefined,
      logo: bizLogo || '',
    };

    try {
      // 1. Send registration to backend API (Supabase PostgreSQL)
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok || !data.success || !data.business) {
        setErrorMessage(data.error || "Erreur lors de l'enregistrement dans Supabase.");
        return;
      }

      // 2. Activate the newly created user & business in context (using its Supabase ID)
      if (data.user) {
        setCurrentUser(data.user);
      }
      switchBusiness(data.business);

      try {
        confetti({
          particleCount: 140,
          spread: 90,
          origin: { y: 0.6 },
        });
      } catch (e) {}

      completeOnboarding();
      setStep(4);
    } catch (err) {
      setErrorMessage("Erreur réseau lors de l'enregistrement de votre entreprise.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="onboarding-page min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/70 text-slate-900 flex flex-col justify-between p-4 md:p-8 select-none font-sans">
      {/* Top Navbar */}
      <div className="max-w-7xl w-full mx-auto flex items-center justify-between py-2 border-b border-slate-200/70">
        <div
          onClick={handleGoBackToPortal}
          className="flex items-center gap-3 cursor-pointer group"
          title="Retourner à l'accueil e-biznis"
        >
          <img
            src="/images/e-biznis_logo_2-removebg.png"
            alt="e-biznis"
            className="h-10 sm:h-12 w-auto max-w-[180px] object-contain"
          />
          <div className="hidden sm:block pl-2 border-l border-slate-200">
            <span className="text-[11px] font-extrabold text-slate-700 uppercase tracking-wider">
              Création d'Entreprise
            </span>
          </div>
        </div>

        {/* Step Indicator */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-500 hidden sm:flex">
            <span className={step === 1 ? 'text-[#00209F]' : step > 1 ? 'text-emerald-600' : ''}>1. Informations</span>
            <span>➔</span>
            <span className={step === 2 ? 'text-[#00209F]' : step > 2 ? 'text-emerald-600' : ''}>2. Forfait</span>
            <span>➔</span>
            <span className={step === 3 ? 'text-[#00209F]' : step > 3 ? 'text-emerald-600' : ''}>3. Paiement</span>
            <span>➔</span>
            <span className={step === 4 ? 'text-[#00209F]' : ''}>4. Démarrage</span>
          </div>

          <div className="flex items-center gap-1.5">
            {[1, 2, 3, 4].map((s) => (
              <div
                key={s}
                className={`h-2 rounded-full transition-all duration-700 ease-out ${
                  step === s
                    ? 'w-7 bg-[#D21034]'
                    : step > s
                    ? 'w-3 bg-emerald-500'
                    : 'w-3 bg-slate-200'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-7xl w-full mx-auto my-auto py-8">
        
        {/* STEP 1: Unified Business Identity, Logo & Login */}
        {step === 1 && (
          <div key="registration-step-1" className="onboarding-step max-w-3xl mx-auto space-y-6">
            <div className="text-center space-y-2">
              <span className="text-[#00209F] font-black text-xs uppercase tracking-wider inline-block">
                Étape 1 sur 3 — Identité & Accès
              </span>
              <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
                Identité & Accès de l'Entreprise
              </h2>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Renseignez les informations de base pour créer votre compte et vos accès sécurisés.
              </p>
            </div>

            {errorMessage && (
              <div className="p-3.5 rounded-2xl bg-red-50 border border-red-200 text-xs font-bold text-[#D21034] animate-shake">
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleStep1Submit} className="bg-white/90 backdrop-blur-sm p-6 md:p-8 rounded-3xl space-y-5 shadow-xl shadow-slate-200/50 text-xs">
              {/* Photo / Logo Upload Box */}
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
                  title="Ajouter une photo de l'entreprise"
                >
                  {bizLogo ? (
                    <>
                      <img
                        src={bizLogo}
                        alt="Logo"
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
                  <p className="font-bold text-slate-900 text-xs">Photo / Logo de l'entreprise</p>
                  <p className="text-[11px] text-slate-500">
                    Optionnel — Cliquez sur le bouton <strong className="text-slate-700">+</strong> pour importer votre logo (PNG, JPG jusqu'à 5 Mo).
                  </p>
                </div>
              </div>

              {/* Business Name */}
              <div>
                <label className="block font-bold text-slate-700 mb-1.5">
                  Nom commercial de l'entreprise <span className="text-[#D21034]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={bizName}
                  onChange={(e) => {
                    const val = e.target.value;
                    setBizName(val);
                    setSubdomain(
                      val
                        .toLowerCase()
                        .replace(/[^a-z0-9]+/g, '-')
                        .replace(/^-|-$/g, '')
                    );
                  }}
                  placeholder="Ex: Caraïbes Solar Solutions, Fleuriste Époque, GraphiPrint..."
                  className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:bg-white focus:border-[#00209F] outline-none transition-all"
                />
              </div>

              {/* Account Credentials: Email & Password */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-2xl bg-slate-50/80 border border-slate-200">
                <div>
                  <label className="block font-bold text-slate-800 mb-1.5 flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-[#00209F]" />
                    Email de connexion administrateur <span className="text-[#D21034]">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={bizEmail}
                    onChange={(e) => setBizEmail(e.target.value)}
                    placeholder="votre-email@gmail.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 text-xs focus:border-[#00209F] outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-800 mb-1.5 flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5 text-[#D21034]" />
                    Mot de passe du compte <span className="text-[#D21034]">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={bizPassword}
                      onChange={(e) => setBizPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full pl-4 pr-10 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 text-xs focus:border-[#00209F] outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-700 cursor-pointer"
                      title={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>

              {/* Activity Category & Department/Commune */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 mb-1.5">
                    Secteur d'activité <span className="text-[#D21034]">*</span>
                  </label>
                  <select
                    value={bizCategory}
                    onChange={(e) => setBizCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:border-[#00209F] outline-none font-medium"
                  >
                    {HAITI_BUSINESS_CATEGORIES.map((cat, idx) => (
                      <option key={idx} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1.5">
                    Département <span className="text-[#D21034]">*</span>
                  </label>
                  <select
                    value={bizDepartment}
                    onChange={(e) => setBizDepartment(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:border-[#00209F] outline-none font-medium"
                  >
                    {HAITI_DEPARTMENTS.map((dept, idx) => (
                      <option key={idx} value={dept}>
                        {dept}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1.5">
                    Commune <span className="text-[#D21034]">*</span>
                  </label>
                  <select
                    value={bizCommune}
                    onChange={(e) => setBizCommune(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:border-[#00209F] outline-none font-medium"
                  >
                    <option>Pétion-Ville</option>
                    <option>Delmas</option>
                    <option>Port-au-Prince</option>
                    <option>Cap-Haïtien</option>
                    <option>Tabarre</option>
                    <option>Carrefour</option>
                    <option>Jacmel</option>
                    <option>Les Cayes</option>
                    <option>Gonaïves</option>
                    <option>Saint-Marc</option>
                    <option>Port-de-Paix</option>
                    <option>Jérémie</option>
                    <option>Hinche</option>
                    <option>Miragoâne</option>
                    <option>Fort-Liberté</option>
                  </select>
                </div>
              </div>

              {/* Physical Address */}
              <div>
                <label className="block font-bold text-slate-700 mb-1.5">
                  Adresse physique
                </label>
                <input
                  type="text"
                  value={bizAddress}
                  onChange={(e) => setBizAddress(e.target.value)}
                  placeholder="Ex: 42, Rue Rebecca / Delmas 33"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:border-[#00209F] outline-none"
                />
              </div>

              {/* Contacts */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
                <div>
                  <label className="block font-bold text-slate-700 mb-1 flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5 text-slate-500" />
                    Téléphone principal <span className="text-[#D21034]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={bizPhone}
                    onChange={(e) => setBizPhone(e.target.value)}
                    placeholder="+509 3800-0000"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    WhatsApp Commercial
                  </label>
                  <input
                    type="text"
                    value={bizWhatsapp}
                    onChange={(e) => setBizWhatsapp(e.target.value)}
                    placeholder="+509 3800-0000"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs outline-none"
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  className="px-6 py-3 rounded-full bg-[#D21034] hover:bg-[#b00d2b] text-white text-xs font-bold shadow-xs transition-all active:scale-95 flex items-center gap-2 cursor-pointer"
                >
                  <span>Continuer vers le choix du forfait</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          </div>
        )}

        {/* STEP 2: Plan Selection */}
        {step === 2 && (
          <div key="registration-step-2" className="onboarding-step space-y-6">
            <div className="text-center space-y-2">
              <span className="text-[#00209F] font-black text-xs uppercase tracking-wider inline-block">
                Étape 2 sur 3 — Choix du Forfait
              </span>
              <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
                Choisissez le forfait adapté à votre commerce
              </h2>
              <p className="text-xs md:text-sm text-slate-500 max-w-md mx-auto">
                Tous nos forfaits incluent 1 mois (30 jours) d'essai complet. Votre entreprise rejoint immédiatement la communauté ebiznis.ht.
              </p>
            </div>

            <PricingSection
              hideHeader={true}
              selectedPlanId={selectedPlan}
              onSelectPlan={(planId) => {
                setSelectedPlan(planId);
                setStep(3);
              }}
            />
          </div>
        )}

        {/* STEP 3: Order Summary & Deferred Payment Selection */}
        {step === 3 && (
          <div key="registration-step-3" className="onboarding-step max-w-3xl mx-auto space-y-6">
            <div className="text-center space-y-2">
              <span className="text-emerald-700 font-black text-xs uppercase tracking-wider inline-block">
                Étape 3 sur 3 — Facturation & Activation
              </span>
              <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
                Récapitulatif & Activation du Compte
              </h2>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Vérifiez votre commande et choisissez votre mode de facturation préféré.
              </p>
            </div>

            {/* Order Summary Card */}
            <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-xs space-y-6 text-xs">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
                <div className="flex items-center gap-4">
                  {bizLogo ? (
                    <img
                      src={bizLogo}
                      alt="Logo"
                      className="w-14 h-14 rounded-2xl object-cover border border-slate-200 shadow-xs"
                    />
                  ) : (
                    <div className="w-14 h-14 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center font-black text-slate-700 text-lg">
                      {bizName.slice(0, 2).toUpperCase() || 'EB'}
                    </div>
                  )}
                  <div>
                    <h3 className="font-extrabold text-base text-slate-900">{bizName}</h3>
                    <p className="text-slate-500 text-xs">{bizCategory} • {bizCommune}, {bizDepartment}</p>
                    <p className="text-slate-600 font-medium text-[11px] mt-0.5">
                      Admin : <span className="font-bold text-[#00209F]">{bizEmail}</span>
                    </p>
                  </div>
                </div>

                <div className="sm:text-right space-y-1 bg-slate-50 sm:bg-transparent p-3 sm:p-0 rounded-2xl w-full sm:w-auto">
                  <span className={`px-2.5 py-0.5 rounded-md text-[11px] border ${currentPlanConfig.badgeClass}`}>
                    Plan {currentPlanConfig.badge}
                  </span>
                  <div className="text-lg font-black text-slate-900">
                    {formatMoney(currentPlanConfig.price)} <span className="text-xs font-normal text-slate-500">/ mois</span>
                  </div>
                </div>
              </div>

              {/* Billing Method Selection - NatCash & MonCash Only */}
              <div className="space-y-3">
                <label className="block font-bold text-slate-800 text-xs">
                  Choisissez votre moyen de facturation ci-dessous :
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* 1. NATCASH (OFFICIAL VIBRANT NATCASH ORANGE) */}
                  <div
                    onClick={() => setBillingMethod('natcash')}
                    className={`relative p-3 sm:p-4 rounded-2xl border-2 cursor-pointer transition-all flex items-center justify-center text-center group bg-[#F37021] hover:bg-[#E05E0F] h-24 sm:h-28 ${
                      billingMethod === 'natcash'
                        ? 'border-[#B84500] shadow-md ring-2 ring-[#F37021]/50'
                        : 'border-[#E05E0F] hover:border-[#B84500] shadow-xs'
                    }`}
                  >
                    {/* Top Right Checkmark Badge */}
                    {billingMethod === 'natcash' && (
                      <div className="absolute -top-2.5 -right-2.5 w-6 h-6 rounded-full bg-[#B84500] text-white flex items-center justify-center shadow-md">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </div>
                    )}
                    <img
                      src="/images/natcash-logo.png"
                      alt="NatCash"
                      className="h-16 sm:h-[72px] w-auto object-contain max-w-[200px] scale-110 drop-shadow-xs"
                    />
                  </div>

                  {/* 2. MONCASH */}
                  <div
                    onClick={() => setBillingMethod('moncash')}
                    className={`relative p-2.5 sm:p-3 rounded-2xl border-2 cursor-pointer transition-all flex items-center justify-center text-center group h-24 sm:h-28 ${
                      billingMethod === 'moncash'
                        ? 'border-[#D21034] bg-red-50/50 shadow-md ring-2 ring-[#D21034]/20'
                        : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-xs'
                    }`}
                  >
                    {/* Top Right Checkmark Badge */}
                    {billingMethod === 'moncash' && (
                      <div className="absolute -top-2.5 -right-2.5 w-6 h-6 rounded-full bg-[#D21034] text-white flex items-center justify-center shadow-md">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </div>
                    )}
                    <img
                      src="/images/moncash-logo.png"
                      alt="MonCash"
                      className="h-16 sm:h-[76px] w-auto object-contain max-w-[180px]"
                    />
                  </div>
                </div>
              </div>

              {errorMessage && (
                <div className="p-3.5 rounded-2xl bg-red-50 border border-red-200 text-xs font-bold text-[#D21034]">
                  {errorMessage}
                </div>
              )}

              {/* Free Trial / Gateway Notice - Clean without background box */}
              <div className="flex items-start gap-2.5 pt-1 text-slate-600">
                <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <p className="font-bold text-slate-800 text-xs">
                    Période d'essai de 30 jours (1 mois gratuit) • 0 $ débité aujourd'hui
                  </p>
                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    Votre entreprise est immédiatement répertoriée dans la communauté <strong>ebiznis.ht</strong>. Vous bénéficiez de 30 jours pour utiliser la caisse POS et le site web e-commerce. À l'issue des 30 jours, un paiement sera requis pour maintenir l'accès au site web et au POS.
                  </p>
                </div>
              </div>

              {/* Action Buttons: Confirm & Skip */}
              <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={handleFinishRegistration}
                  className="flex-1 w-full py-3.5 rounded-full bg-[#D21034] hover:bg-[#b00d2b] disabled:opacity-75 text-white text-xs font-black shadow-md shadow-red-600/20 transition-all active:scale-98 flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Création de votre compte en cours...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>Confirmer & Activer mon Entreprise</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={handleFinishRegistration}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all active:scale-98 flex items-center justify-center gap-1.5 cursor-pointer border border-slate-200"
                  title="Sauter cette étape et activer directement en mode test"
                >
                  <span>Passer (Skip)</span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* STEP 4: Smart Startup Selection (Website Builder with AI vs POS Direct vs Dashboard) */}
        {step === 4 && (
          <div key="registration-step-4" className="onboarding-step max-w-4xl mx-auto space-y-8 text-center">
            {/* Header & Success Banner */}
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 text-emerald-600 border border-emerald-500/20 text-xs font-black">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Entreprise Enregistrée avec Succès !</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
                Bienvenue sur e-biznis, {bizName || 'Partenaire'} !
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 max-w-xl mx-auto leading-relaxed">
                Votre entreprise est désormais intégrée à la communauté <strong>ebiznis.ht</strong>. Par quoi souhaitez-vous commencer aujourd'hui ?
              </p>
            </div>

            {/* 3 Choices Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-left pt-2">
              {/* Option 1: Website Builder with AI */}
              <div
                onClick={() => {
                  completeOnboarding();
                  setAppMode('business');
                  setActiveTab('website');
                }}
                className="p-6 sm:p-7 rounded-3xl bg-white border-2 border-purple-500 hover:border-purple-600 shadow-xl hover:shadow-2xl transition-all cursor-pointer group relative overflow-hidden flex flex-col justify-between"
              >
                <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-black text-[10px] tracking-wider uppercase shadow-xs">
                  Recommandé ✨
                </div>

                <div className="space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Sparkles className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-slate-900 group-hover:text-purple-600 transition-colors flex items-center gap-2">
                      <span>Construire mon Site Web avec l'IA</span>
                    </h3>
                    <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                      Générez en 1 clic l'ensemble de votre site web (Accueil, Boutique, Services, Contact, photos & catalogue). Vous pourrez l'interrompre pour aller au POS à tout moment.
                    </p>
                  </div>
                </div>

                <div className="pt-6">
                  <button
                    type="button"
                    className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-black text-xs shadow-md shadow-purple-600/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Lancer le Website Builder IA</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Option 2: Direct POS Cashier */}
              <div
                onClick={() => {
                  completeOnboarding();
                  setAppMode('business');
                  setActiveTab('pos');
                }}
                className="p-6 sm:p-7 rounded-3xl bg-white border-2 border-slate-200 hover:border-[#00209F] shadow-md hover:shadow-xl transition-all cursor-pointer group flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-blue-50 text-[#00209F] flex items-center justify-center group-hover:scale-110 transition-transform">
                    <CreditCard className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-slate-900 group-hover:text-[#00209F] transition-colors flex items-center gap-2">
                      <span>Accéder directement à la Caisse POS</span>
                    </h3>
                    <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                      Démarrez vos ventes et encaissements physiques (MonCash, NatCash, Cash) immédiatement. Vous pourrez créer votre site plus tard depuis le menu latéral.
                    </p>
                  </div>
                </div>

                <div className="pt-6">
                  <button
                    type="button"
                    className="w-full py-3.5 rounded-2xl bg-[#D21034] hover:bg-[#b00d2b] text-white font-black text-xs shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Ouvrir le Point de Vente POS</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Sub-link to Dashboard */}
            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  completeOnboarding();
                  setAppMode('business');
                  setActiveTab('dashboard');
                }}
                className="text-xs font-bold text-slate-500 hover:text-slate-900 transition-colors py-2 px-4 rounded-xl hover:bg-slate-100 inline-flex items-center gap-1.5"
              >
                <span>Ou aller directement au Tableau de Bord</span>
                <span>➔</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Footer Back Link */}
      <div className="max-w-7xl w-full mx-auto flex items-center justify-between pt-6 border-t border-slate-200/70">
        {step > 1 && step < 4 ? (
          <button
            type="button"
            onClick={() => setStep(step - 1)}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-white hover:bg-slate-100 text-slate-700 text-xs font-bold border border-slate-200 transition-colors shadow-2xs cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Retour à l'étape précédente</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={handleGoBackToPortal}
            className="text-xs text-slate-600 hover:text-[#00209F] transition-colors font-bold cursor-pointer py-2 px-3 rounded-lg hover:bg-slate-100 flex items-center gap-1.5"
          >
            ← Retour à l'accueil
          </button>
        )}

        <div className="text-[11px] text-slate-400">
          Plateforme e-biznis Haïti 🇭🇹 • Données hébergées en toute sécurité
        </div>
      </div>
    </div>
  );
};
