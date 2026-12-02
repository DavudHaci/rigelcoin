"use client";

import React, { useState } from "react";
import { Mail, MessageSquare, AlertCircle, CheckCircle2, Send, Building } from "lucide-react";
import { SITE_CONFIG } from "@/data/operators";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "Question sur un opérateur",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="border-b border-slate-800 pb-4">
        <p className="text-[11px] font-black uppercase tracking-[0.2em] text-sky-400">
          Contact & Rédaction
        </p>
        <h1 className="mt-2 text-3xl font-black text-white sm:text-4xl">
          Contactez l&apos;Équipe BetArtists
        </h1>
        <p className="mt-2 text-xs sm:text-sm text-slate-400">
          Une question sur nos analyses, une erreur à signaler sur une fiche opérateur ou une demande d&apos;information.
        </p>
      </div>

      <div className="mt-8 grid gap-8 md:grid-cols-[1.2fr_1fr]">
        {/* Contact Form */}
        <div className="rounded-2xl border border-slate-800 bg-[#0d1527] p-6 shadow-xl">
          <h2 className="text-lg font-black text-white flex items-center gap-2">
            <MessageSquare className="size-5 text-sky-400" />
            Formulaire de message
          </h2>

          {submitted ? (
            <div className="mt-6 rounded-xl border border-emerald-500/30 bg-emerald-950/40 p-5 text-center">
              <CheckCircle2 className="size-10 text-emerald-400 mx-auto" />
              <h3 className="mt-2 text-base font-bold text-white">Message transmis</h3>
              <p className="mt-1 text-xs text-emerald-200">
                Merci {formData.name}, notre équipe éditoriale vous répondra à l&apos;adresse {formData.email} dans les plus brefs délais (24 à 48 heures ouvrées).
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-4 rounded-xl bg-sky-500 px-4 py-1.5 text-xs font-bold text-slate-950"
              >
                Envoyer un autre message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                  Nom et Prénom
                </label>
                <input
                  type="text"
                  required
                  placeholder="Jean Dupont"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:border-sky-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                  Adresse e-mail
                </label>
                <input
                  type="email"
                  required
                  placeholder="jean.dupont@orange.fr"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:border-sky-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                  Objet de la demande
                </label>
                <select
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2.5 text-xs sm:text-sm text-white focus:border-sky-400 focus:outline-none"
                >
                  <option value="Question sur un opérateur">Question sur un opérateur agréé</option>
                  <option value="Signalement de fiche">Signaler une erreur ou une offre expirée</option>
                  <option value="Demande d'information">Demande d&apos;information légale</option>
                  <option value="Autre">Autre demande</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                  Votre message
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Détaillez votre question ou remarque ici..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:border-sky-400 focus:outline-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full cta-button flex items-center justify-center gap-2 rounded-xl py-3 text-xs uppercase tracking-wider"
              >
                <span>Envoyer le message</span>
                <Send className="size-3.5" />
              </button>
            </form>
          )}
        </div>

        {/* Corporate info and guidance */}
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-800 bg-[#0d1527] p-5 space-y-3">
            <h3 className="text-xs font-black uppercase tracking-wider text-sky-400 flex items-center gap-2">
              <Mail className="size-4" />
              Courrier Électronique
            </h3>
            <p className="text-xs text-slate-300">
              Pour toute correspondance directe avec notre rédaction :
            </p>
            <p className="text-sm font-bold text-white bg-slate-900 px-3 py-2 rounded-xl border border-slate-800">
              {SITE_CONFIG.email}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-[#0d1527] p-5 space-y-2 text-xs text-slate-300">
            <h3 className="text-xs font-black uppercase tracking-wider text-sky-400 flex items-center gap-2">
              <Building className="size-4" />
              Siège Social
            </h3>
            <p className="font-semibold text-white">{SITE_CONFIG.publisher.company}</p>
            <p>{SITE_CONFIG.publisher.address}</p>
            <p className="text-slate-400">{SITE_CONFIG.publisher.registration}</p>
          </div>

          <div className="rounded-2xl border border-amber-500/30 bg-amber-950/20 p-5 text-xs text-amber-200 space-y-2">
            <h3 className="font-bold text-white flex items-center gap-1.5 text-sm">
              <AlertCircle className="size-4 text-amber-400" />
              Rappel d&apos;assistance aux joueurs
            </h3>
            <p className="leading-relaxed">
              BetArtists n&apos;est pas une salle de jeux et n&apos;intervient pas dans les litiges commerciaux entre parieurs et opérateurs agréés.
            </p>
            <p className="leading-relaxed">
              En cas de réclamation concernant votre compte joueur, contactez le service client de l&apos;opérateur ou saisissez le <strong>Médiateur des Jeux en Ligne de l&apos;ANJ</strong>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
