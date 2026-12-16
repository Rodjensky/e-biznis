'use client';

import React, { useState } from 'react';

export const ContactSection: React.FC = () => {
  const [nom, setNom] = useState('');
  const [prenom, setPrenom] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('');
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nom.trim() || !prenom.trim() || !email.trim() || !message.trim()) {
      return;
    }

    setIsLoading(true);
    setErrorMessage('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nom, prenom, email, role, message }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setIsSubmitted(true);
      } else {
        // Fallback to mailto
        const subject = encodeURIComponent(`Nouveau message e-biznis - ${prenom} ${nom}${role ? ` (${role})` : ''}`);
        const body = encodeURIComponent(
          `Nom : ${nom}\nPrénom : ${prenom}\nEmail : ${email}\nRôle dans l'entreprise : ${role || 'Non spécifié'}\n\nMessage :\n${message}`
        );
        window.location.href = `mailto:pitonrodjy@gmail.com?subject=${subject}&body=${body}`;
        setIsSubmitted(true);
      }
    } catch (err) {
      const subject = encodeURIComponent(`Nouveau message e-biznis - ${prenom} ${nom}${role ? ` (${role})` : ''}`);
      const body = encodeURIComponent(
        `Nom : ${nom}\nPrénom : ${prenom}\nEmail : ${email}\nRôle dans l'entreprise : ${role || 'Non spécifié'}\n\nMessage :\n${message}`
      );
      window.location.href = `mailto:pitonrodjy@gmail.com?subject=${subject}&body=${body}`;
      setIsSubmitted(true);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setNom('');
    setPrenom('');
    setEmail('');
    setRole('');
    setMessage('');
    setIsSubmitted(false);
    setErrorMessage('');
  };

  return (
    <section id="contact" className="w-full py-12 md:py-16 px-4 md:px-8 font-sans bg-gradient-to-br from-slate-50 via-white to-blue-50/80">
      <div className="max-w-5xl mx-auto space-y-10 md:space-y-12">
        {/* Header */}
        <div className="text-center space-y-3">
          <span className="px-3.5 py-1.5 rounded-full bg-white/80 text-[#00209F] font-semibold text-[11px] uppercase tracking-[0.14em] border border-blue-100 inline-block shadow-sm">
            Support & Échanges Directs
          </span>
          <h1 className="text-3xl md:text-5xl font-bold text-slate-950 tracking-tight">
            Contactez l'équipe e-biznis
          </h1>
          <p className="text-sm md:text-base text-slate-600 max-w-xl mx-auto leading-relaxed">
            Une question sur la plateforme, un besoin d'assistance pour votre commerce ou une proposition de partenariat ?
          </p>
        </div>

        {/* Contact Grid: Info Cards + Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-7 items-stretch">
          {/* Left Side: Info cards */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            <div className="p-5 md:p-6 rounded-2xl bg-white/90 border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow">
              <div>
                <h4 className="font-semibold text-slate-900 text-sm">Email direct</h4>
                <p className="text-xs text-slate-500 mt-1">
                  Réponse garantie sous 24h ouvrées.
                </p>
                <a
                  href="mailto:pitonrodjy@gmail.com"
                  className="inline-block mt-3 font-semibold text-sm text-[#00209F] hover:text-[#D21034] transition-colors"
                >
                  pitonrodjy@gmail.com
                </a>
              </div>
            </div>

            <div className="p-5 md:p-6 rounded-2xl bg-white/90 border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow">
              <div>
                <h4 className="font-semibold text-slate-900 text-sm">Assistance WhatsApp</h4>
                <p className="text-xs text-slate-500 mt-1">
                  Support commerçants & accompagnement digital.
                </p>
                <span className="inline-block mt-3 font-medium text-sm text-slate-700">
                  Disponible 7j/7 pour les membres
                </span>
              </div>
            </div>

            <div className="p-5 md:p-6 rounded-2xl bg-white/90 border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow sm:col-span-2 lg:col-span-1">
              <div>
                <h4 className="font-semibold text-slate-900 text-sm">Couverture nationale</h4>
                <p className="text-xs text-slate-500 mt-1">
                  Présence et intégration dans les 10 départements d'Haïti.
                </p>
              </div>
            </div>
          </div>

          {/* Right Side: Contact Form Box */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 p-6 md:p-8 shadow-sm">
          {isSubmitted ? (
            <div className="py-8 text-center space-y-4 animate-fade-in">
              <div className="mx-auto h-1 w-12 rounded-full bg-emerald-500">
              </div>
              <div className="space-y-1">
                <h3 className="font-extrabold text-base text-slate-900">Merci {prenom} !</h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  Votre message est transmis à <strong className="text-slate-700">pitonrodjy@gmail.com</strong>.
                </p>
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="px-5 py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-colors"
              >
                Envoyer un autre message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5 text-sm">
              {/* Row 1: Nom & Prénom */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 mb-1.5">
                    Nom <span className="text-slate-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={nom}
                    onChange={(e) => setNom(e.target.value)}
                    placeholder="Ex: Jean"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm placeholder:text-slate-400 focus:bg-white focus:border-[#00209F] focus:ring-4 focus:ring-blue-100 outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1.5">
                    Prénom <span className="text-slate-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={prenom}
                    onChange={(e) => setPrenom(e.target.value)}
                    placeholder="Ex: Marc"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm placeholder:text-slate-400 focus:bg-white focus:border-[#00209F] focus:ring-4 focus:ring-blue-100 outline-none transition-all"
                  />
                </div>
              </div>

              {/* Row 2: Email & Rôle optionnel */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 mb-1.5">
                    Email <span className="text-slate-400">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="votre-email@gmail.com"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm placeholder:text-slate-400 focus:bg-white focus:border-[#00209F] focus:ring-4 focus:ring-blue-100 outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1.5 flex items-center justify-between">
                    <span>Rôle dans l'entreprise</span>
                    <span className="text-[10px] text-slate-400 font-normal">Optionnel</span>
                  </label>
                  <input
                    type="text"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    placeholder="Ex: Fondateur, Gérant, Particulier..."
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm placeholder:text-slate-400 focus:bg-white focus:border-[#00209F] focus:ring-4 focus:ring-blue-100 outline-none transition-all"
                  />
                </div>
              </div>

              {/* Row 3: Message */}
              <div>
                <label className="block font-bold text-slate-700 mb-1.5">
                  Message <span className="text-slate-400">*</span>
                </label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Écrivez votre message ici..."
                  className="w-full p-4 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm placeholder:text-slate-400 focus:bg-white focus:border-[#00209F] focus:ring-4 focus:ring-blue-100 outline-none transition-all resize-none"
                />
              </div>

              {/* Submit button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3.5 rounded-xl bg-[#00209F] hover:bg-[#001977] disabled:opacity-75 text-white font-semibold text-sm shadow-md shadow-blue-900/15 transition-all active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isLoading ? (
                    <>
                      <span>Envoi en cours...</span>
                    </>
                  ) : (
                    <>
                      <span>Envoyer le message</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
        </div>
      </div>
    </section>
  );
};
