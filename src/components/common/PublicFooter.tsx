'use client';

import React from 'react';
import { useBusiness } from '../../context/BusinessContext';
import {
  Building,
  Mail,
  Phone,
  MapPin,
  ShieldCheck,
  CreditCard,
  ExternalLink,
  Sparkles,
  ArrowRight
} from 'lucide-react';

export const PublicFooter: React.FC = () => {
  const { setAppMode, setActiveTab } = useBusiness();

  return (
    <footer className="bg-white border-t border-slate-200 text-slate-600 text-xs font-sans select-none">
      {/* Top Banner / CTA */}
      <div className="bg-white border-b border-slate-100 py-10 px-4 md:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left space-y-1">
            <h3 className="text-base md:text-lg font-black text-slate-900 tracking-tight">
              Prêt à digitaliser votre entreprise ?
            </h3>
            <p className="text-xs text-slate-500">
              Rejoignez plus de 1 200 commerçants et professionnels connectés sur e-biznis.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                setActiveTab('onboarding');
                setAppMode('business');
              }}
              className="px-5 py-2.5 rounded-full bg-[#D21034] hover:bg-[#b00d2b] text-white font-bold text-xs shadow-xs transition-all active:scale-95 flex items-center gap-1.5 cursor-pointer"
            >
              <span>Créer mon compte</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setAppMode('pricing')}
              className="px-4 py-2.5 rounded-full bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 font-bold text-xs transition-colors cursor-pointer"
            >
              Voir les forfaits
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Col 1: Brand & Presentation */}
          <div className="space-y-3.5">
            <div
              onClick={() => setAppMode('discovery')}
              className="inline-block cursor-pointer"
            >
              <img
                src="/images/e-biznis_logo_2-removebg.png"
                alt="e-biznis"
                className="h-11 w-auto max-w-[200px] object-contain"
              />
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              Le système d'exploitation unifié pour les entreprises et le commerce en Haïti 🇭🇹.
            </p>
            <div className="pt-2 flex items-center gap-2 text-[11px] text-slate-500">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Paiements sécurisés MonCash & NatCash</span>
            </div>
          </div>

          {/* Col 2: Navigation Rapide */}
          <div className="space-y-3">
            <h4 className="font-extrabold text-slate-900 text-xs uppercase tracking-wider">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs text-slate-600">
              <li>
                <button
                  onClick={() => setAppMode('discovery')}
                  className="hover:text-[#00209F] transition-colors cursor-pointer"
                >
                  Accueil / Recherche
                </button>
              </li>
              <li>
                <button
                  onClick={() => setAppMode('products')}
                  className="hover:text-[#00209F] transition-colors cursor-pointer"
                >
                  Offres Flash & Produits
                </button>
              </li>
              <li>
                <button
                  onClick={() => setAppMode('services')}
                  className="hover:text-[#00209F] transition-colors cursor-pointer"
                >
                  Nos Entreprises & Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => setAppMode('pricing')}
                  className="hover:text-[#00209F] transition-colors cursor-pointer"
                >
                  Tarifs & Forfaits
                </button>
              </li>
              <li>
                <button
                  onClick={() => setAppMode('contact')}
                  className="hover:text-[#00209F] transition-colors cursor-pointer"
                >
                  Contact & Support
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact direct */}
          <div className="space-y-3">
            <h4 className="font-extrabold text-slate-900 text-xs uppercase tracking-wider">
              Assistance & Contact
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-600">
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-slate-400" />
                <a
                  href="mailto:pitonrodjy@gmail.com"
                  className="hover:text-[#00209F] transition-colors"
                >
                  pitonrodjy@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-slate-400" />
                <span>Support WhatsApp disponible 7j/7</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                <span>Port-au-Prince, Haïti</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Copyright */}
        <div className="mt-10 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-400">
          <div>
            © {new Date().getFullYear()} <strong className="text-slate-600">e-biznis</strong>. Tous droits réservés.
          </div>
          <div className="flex items-center gap-4">
            <span>Passerelles : MonCash | NatCash | Visa</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
