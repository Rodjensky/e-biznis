'use client';

import React, { useState } from 'react';
import { useBusiness } from '../../context/BusinessContext';
import {
  Mail,
  Lock,
  ArrowRight,
  X,
  Loader2,
  Eye,
  EyeOff,
} from 'lucide-react';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onGoToRegister: () => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({
  isOpen,
  onClose,
  onGoToRegister,
}) => {
  const { setAppMode, setActiveTab, switchBusiness, setCurrentUser, addNotification } = useBusiness();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setErrorMsg('Veuillez remplir tous les champs.');
      return;
    }

    setIsLoading(true);
    setErrorMsg('');

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        if (data.user) {
          setCurrentUser(data.user);
        }
        if (data.business) {
          switchBusiness(data.business);
          setActiveTab('website');
        } else {
          setActiveTab('website');
        }
        addNotification('success', 'Connexion réussie', `Bienvenue dans votre espace ${data.business?.name || 'entreprise'}.`);
        setAppMode('business');
        onClose();
      } else {
        setErrorMsg(data.error || 'Identifiants incorrects.');
      }
    } catch (err) {
      setErrorMsg('Erreur réseau lors de la connexion à Supabase.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-modal fixed inset-0 z-50 overflow-y-auto select-none font-sans animate-fade-in flex items-center justify-center p-4 sm:p-6">
      {/* Frosted Glass Blur Backdrop */}
      <div
        className="fixed inset-0 bg-slate-950/65 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Floating Center Modal Box */}
      <div
        className="relative bg-white rounded-[28px] max-w-lg w-full p-7 sm:p-10 shadow-2xl border border-slate-200/80 z-10 animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header Row with Logo & Close Button */}
        <div className="flex items-center justify-between pb-6">
          <img
            src="/images/e-biznis_logo_2-removebg.png"
            alt="e-biznis"
            className="h-9 w-auto object-contain"
          />

          <button
            onClick={onClose}
            className="p-2 rounded-full text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
            title="Fermer"
            aria-label="Fermer la fenêtre de connexion"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Title and Subtitle */}
        <div className="pt-7 pb-3">
          <h3 id="login-title" className="text-2xl sm:text-[28px] font-bold text-slate-950 tracking-tight">
            Connexion
          </h3>
          <p className="text-sm sm:text-base leading-relaxed text-slate-500 mt-2 max-w-md">
            Accédez à votre espace d'administration et caisse POS.
          </p>
        </div>

        {/* Error Message */}
        {errorMsg && (
          <div role="alert" className="my-4 p-3.5 rounded-xl bg-red-50 border border-red-200 text-sm font-medium text-[#D21034] animate-shake">
            {errorMsg}
          </div>
        )}

        {/* Login Form */}
        <form aria-labelledby="login-title" onSubmit={handleSubmit} className="space-y-5 pt-3">
          <div>
            <label htmlFor="login-email" className="block text-sm font-semibold text-slate-700 mb-2">
              Email professionnel ou administrateur
            </label>
            <div className="relative">
              <input
                type="email"
                id="login-email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="contact@entreprise.ht ou email@gmail.com"
                className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-slate-50/80 border border-slate-200 text-slate-900 text-sm sm:text-base placeholder:text-slate-400 focus:bg-white focus:border-[#00209F] focus:ring-4 focus:ring-blue-100 outline-none transition-all"
              />
              <Mail className="w-4 h-4 text-slate-400 absolute left-4 top-4" />
            </div>
          </div>

          <div>
            <label htmlFor="login-password" className="block text-sm font-semibold text-slate-700 mb-2">
              Mot de passe
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                id="login-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full pl-12 pr-12 py-3.5 rounded-xl bg-slate-50/80 border border-slate-200 text-slate-900 text-sm sm:text-base placeholder:text-slate-400 focus:bg-white focus:border-[#00209F] focus:ring-4 focus:ring-blue-100 outline-none transition-all"
              />
              <Lock className="w-4 h-4 text-slate-400 absolute left-4 top-4" />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-3.5 text-slate-400 hover:text-slate-700 cursor-pointer"
                aria-label={showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Remember Me & Forgot Password */}
          <div className="flex items-center justify-between gap-3 text-sm pt-1">
            <label className="flex items-center gap-2 cursor-pointer text-slate-600 font-medium">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded accent-[#00209F] focus:ring-0 cursor-pointer"
              />
              <span>Se souvenir de moi</span>
            </label>

            <a
              href="mailto:pitonrodjy@gmail.com?subject=Recuperation%20mot%20de%20passe%20e-biznis"
              className="text-[#00209F] font-bold hover:underline"
            >
              Mot de passe oublié ?
            </a>
          </div>

          {/* Submit Action Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-4 rounded-xl bg-[#D21034] hover:bg-[#b00d2b] text-white font-semibold text-sm sm:text-base shadow-lg shadow-red-900/15 transition-all active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75 mt-2 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-red-200"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Connexion en cours...</span>
              </>
            ) : (
              <>
                <span>Se connecter</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Footer Link: Create Account */}
        <div className="mt-7 pt-5 border-t border-slate-100 text-center text-sm text-slate-500">
          <span>Vous n'avez pas de compte ? </span>
          <button
            type="button"
            onClick={() => {
              onClose();
              onGoToRegister();
            }}
            className="text-[#D21034] font-black hover:underline cursor-pointer ml-1"
          >
            Créer mon compte
          </button>
        </div>
      </div>
    </div>
  );
};



