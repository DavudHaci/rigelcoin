"use client";

import React, { useState } from "react";
import { Operator, OPERATORS } from "@/data/operators";
import { OperatorLogo } from "./OperatorLogo";
import {
  Star,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  ShieldCheck,
  Clock,
  ArrowRight,
  Wallet,
  Check,
  X as XIcon,
  Zap,
  Smartphone,
  CreditCard,
  SlidersHorizontal,
} from "lucide-react";

export const Ranking: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<"all" | "sports" | "poker" | "turf">("all");
  const [onlyInstant, setOnlyInstant] = useState(false);
  const [lowDepositOnly, setLowDepositOnly] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filteredOperators = OPERATORS.filter((op) => {
    if (activeCategory !== "all" && !op.categories.includes(activeCategory)) {
      return false;
    }
    if (onlyInstant && !op.instantWithdrawal) {
      return false;
    }
    if (lowDepositOnly && op.minDeposit > 5) {
      return false;
    }
    return true;
  });

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="selection" className="scroll-mt-24 mt-6">
      <div className="mx-auto max-w-5xl px-4 pb-2 sm:px-6">
        <h2 className="sr-only">Classement des plateformes de jeux en ligne agréées ANJ</h2>

        {/* Filter Controls Bar */}
        <div className="mb-5 rounded-2xl border border-slate-800 bg-[#0d1527] p-3.5 shadow-md">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            {/* Category tabs */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-bold text-slate-400 mr-1 uppercase tracking-wider flex items-center gap-1">
                <SlidersHorizontal className="size-3 text-sky-400" />
                Catégorie :
              </span>
              <button
                type="button"
                onClick={() => setActiveCategory("all")}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition-all ${
                  activeCategory === "all"
                    ? "bg-sky-500 text-slate-950 shadow-sm"
                    : "bg-slate-800/80 text-slate-300 hover:text-white hover:bg-slate-700"
                }`}
              >
                Tous ({OPERATORS.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveCategory("sports")}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition-all ${
                  activeCategory === "sports"
                    ? "bg-sky-500 text-slate-950 shadow-sm"
                    : "bg-slate-800/80 text-slate-300 hover:text-white hover:bg-slate-700"
                }`}
              >
                Paris Sportifs
              </button>
              <button
                type="button"
                onClick={() => setActiveCategory("poker")}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition-all ${
                  activeCategory === "poker"
                    ? "bg-sky-500 text-slate-950 shadow-sm"
                    : "bg-slate-800/80 text-slate-300 hover:text-white hover:bg-slate-700"
                }`}
              >
                Poker en Ligne
              </button>
              <button
                type="button"
                onClick={() => setActiveCategory("turf")}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition-all ${
                  activeCategory === "turf"
                    ? "bg-sky-500 text-slate-950 shadow-sm"
                    : "bg-slate-800/80 text-slate-300 hover:text-white hover:bg-slate-700"
                }`}
              >
                Turf (Courses)
              </button>
            </div>

            {/* Quick Feature Toggles */}
            <div className="flex flex-wrap items-center gap-2 border-t md:border-t-0 border-slate-800 pt-2 md:pt-0">
              <button
                type="button"
                onClick={() => setOnlyInstant(!onlyInstant)}
                className={`flex items-center gap-1.5 rounded-xl border px-3 py-1 text-xs font-semibold transition ${
                  onlyInstant
                    ? "border-emerald-500 bg-emerald-950/40 text-emerald-300"
                    : "border-slate-800 bg-slate-900/60 text-slate-400 hover:text-slate-200"
                }`}
              >
                <Zap className="size-3 text-emerald-400" />
                <span>Retrait instantané</span>
              </button>

              <button
                type="button"
                onClick={() => setLowDepositOnly(!lowDepositOnly)}
                className={`flex items-center gap-1.5 rounded-xl border px-3 py-1 text-xs font-semibold transition ${
                  lowDepositOnly
                    ? "border-sky-500 bg-sky-950/40 text-sky-300"
                    : "border-slate-800 bg-slate-900/60 text-slate-400 hover:text-slate-200"
                }`}
              >
                <Wallet className="size-3 text-sky-400" />
                <span>Dépôt dès 5 €</span>
              </button>
            </div>
          </div>
        </div>

        {/* Operators List */}
        <ol className="flex flex-col gap-4">
          {filteredOperators.map((operator) => {
            const isExpanded = expandedId === operator.id;

            return (
              <li key={operator.id} className="list-none">
                <article
                  aria-label={`${operator.rank}. ${operator.name}`}
                  className="premium-card relative overflow-hidden rounded-2xl border border-slate-800 bg-[#0d1527]"
                >
                  {/* Top Badge Ribbon */}
                  {operator.badge && (
                    <div className="absolute left-0 top-0 z-10 flex">
                      <span
                        className={`px-3.5 py-1 text-[10px] font-black uppercase tracking-wider rounded-br-xl ${
                          operator.rank === 1
                            ? "badge-gold"
                            : operator.rank === 2
                            ? "badge-royal"
                            : operator.rank === 3
                            ? "badge-emerald"
                            : "bg-slate-800 text-sky-300 border-r border-b border-slate-700"
                        }`}
                      >
                        {operator.badge}
                      </span>
                    </div>
                  )}

                  {/* Desktop Layout */}
                  <div className="hidden md:flex min-h-[118px] items-center gap-0 px-4 py-3.5 lg:px-6">
                    {/* Rank */}
                    <div className="flex w-11 shrink-0 items-center justify-center">
                      <span className="text-2xl font-black tabular-nums text-slate-200 lg:text-3xl">
                        #{operator.rank}
                      </span>
                    </div>

                    {/* Logo & Platform Info */}
                    <div className="flex w-[150px] shrink-0 flex-col items-center justify-center border-r border-slate-800 px-3 lg:w-[170px]">
                      <OperatorLogo id={operator.id} name={operator.name} className="w-full" />
                      <div className="mt-2 flex items-center gap-1.5 text-[10px] text-slate-400">
                        <Smartphone className="size-3 text-sky-400" />
                        <span>App : <strong>{operator.appStoreRating}/5</strong></span>
                      </div>
                    </div>

                    {/* Bonus & Key Features */}
                    <div className="min-w-0 flex-1 border-r border-slate-800 px-4 py-1 lg:px-6">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-sky-400">
                          {operator.bonusTitle}
                        </span>
                        <span className="text-[10px] text-emerald-400 flex items-center gap-1 font-semibold">
                          <ShieldCheck className="size-3" />
                          Agréé ANJ (.fr)
                        </span>
                      </div>
                      <p className="mt-0.5 text-base font-black leading-snug text-white">
                        {operator.bonusHighlight}
                      </p>
                      <p className="text-xs text-slate-300 mt-0.5">
                        {operator.bonusDetail}
                      </p>

                      {/* Micro info pills */}
                      <div className="mt-2 flex flex-wrap items-center gap-3 text-[11px] text-slate-300">
                        <span className="inline-flex items-center gap-1 font-medium">
                          <Clock className="size-3 text-sky-400" />
                          Retrait : <strong className="text-white">{operator.withdrawalTime}</strong>
                        </span>
                        <span>•</span>
                        <span className="inline-flex items-center gap-1 font-medium">
                          <Wallet className="size-3 text-sky-400" />
                          Dépôt min : <strong className="text-white">{operator.minDeposit} €</strong>
                        </span>
                        <span>•</span>
                        <span className="text-amber-300 text-[10px] font-medium">
                          {operator.wageringRequirements}
                        </span>
                      </div>
                    </div>

                    {/* Score column */}
                    <div className="flex w-[125px] shrink-0 flex-col items-center justify-center gap-1 border-r border-slate-800 px-3 lg:w-[145px]">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Note BetArtists
                      </span>
                      <div className="flex items-baseline">
                        <span className="text-3xl font-black leading-none tabular-nums text-sky-400 lg:text-[2.1rem]">
                          {operator.rating.toFixed(1)}
                        </span>
                        <span className="ml-1 text-xs font-bold text-slate-400">
                          / 10
                        </span>
                      </div>
                      <div className="flex items-center gap-0.5 text-amber-400">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className="size-3 fill-amber-400 text-amber-400" />
                        ))}
                      </div>
                      <span className="text-[9px] text-slate-400">
                        {operator.voteCount.toLocaleString("fr-FR")} avis vérifiés
                      </span>
                    </div>

                    {/* CTA Actions */}
                    <div className="flex w-[145px] shrink-0 flex-col items-center justify-center gap-2 px-3 lg:w-[160px]">
                      <a
                        href={operator.ctaUrl}
                        target="_blank"
                        rel="nofollow sponsored noopener noreferrer"
                        className="cta-button flex h-11 w-full items-center justify-center gap-1.5 rounded-xl px-3 text-center text-xs uppercase tracking-wider"
                      >
                        <span>Visiter le site</span>
                        <ExternalLink className="size-3.5" />
                      </a>
                      <button
                        onClick={() => toggleExpand(operator.id)}
                        className="flex items-center gap-1 text-[11px] font-semibold text-slate-400 hover:text-white transition-colors"
                      >
                        <span>Détails & Avis ANJ</span>
                        {isExpanded ? <ChevronUp className="size-3" /> : <ChevronDown className="size-3" />}
                      </button>
                    </div>
                  </div>

                  {/* Mobile Layout */}
                  <div className="p-3.5 md:hidden">
                    <div className="flex items-center justify-between pt-4 pb-2 border-b border-slate-800">
                      <div className="flex items-center gap-2">
                        <span className="flex size-7 items-center justify-center rounded-lg bg-slate-800 text-sm font-black text-white">
                          #{operator.rank}
                        </span>
                        <OperatorLogo id={operator.id} name={operator.name} />
                      </div>
                      <div className="flex items-center gap-1 bg-slate-800/90 px-3 py-1 rounded-full border border-slate-700">
                        <span className="text-sm font-black text-sky-400">
                          {operator.rating.toFixed(1)}
                        </span>
                        <span className="text-[10px] text-slate-400">/10</span>
                        <Star className="size-3 fill-amber-400 text-amber-400 ml-0.5" />
                      </div>
                    </div>

                    <div className="py-2.5">
                      <span className="text-[10px] font-black uppercase tracking-wider text-sky-400">
                        {operator.bonusTitle}
                      </span>
                      <p className="text-sm font-bold text-white mt-0.5">
                        {operator.bonusHighlight}
                      </p>
                      <p className="text-xs text-slate-300 mt-0.5">
                        {operator.bonusDetail}
                      </p>
                      <div className="mt-2.5 flex items-center justify-between text-[11px] text-slate-300">
                        <span>Retrait : <strong className="text-white">{operator.withdrawalTime}</strong></span>
                        <span>Dépôt min : <strong className="text-white">{operator.minDeposit} €</strong></span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 pt-2 border-t border-slate-800">
                      <button
                        onClick={() => toggleExpand(operator.id)}
                        className="flex-1 py-2.5 text-center text-xs font-semibold text-slate-300 bg-slate-800/80 rounded-xl hover:bg-slate-700"
                      >
                        {isExpanded ? "Fermer l'avis" : "Détails & Avis"}
                      </button>
                      <a
                        href={operator.ctaUrl}
                        target="_blank"
                        rel="nofollow sponsored noopener noreferrer"
                        className="cta-button flex-1 py-2.5 text-center text-xs uppercase tracking-wider rounded-xl flex items-center justify-center gap-1"
                      >
                        <span>Visiter</span>
                        <ExternalLink className="size-3" />
                      </a>
                    </div>
                  </div>

                  {/* Expandable Details Drawer */}
                  {isExpanded && (
                    <div className="border-t border-slate-800 bg-[#09101d] p-4 text-xs transition-all">
                      <div className="grid gap-5 md:grid-cols-2">
                        {/* Legal & Banking Details */}
                        <div className="space-y-2">
                          <h4 className="font-black text-sky-400 uppercase text-[11px] tracking-wider flex items-center gap-1.5">
                            <ShieldCheck className="size-4 text-emerald-400" />
                            Agrément Officiel & Réglementation ANJ
                          </h4>
                          <ul className="space-y-1.5 text-slate-300">
                            <li>
                              <strong className="text-white">Opérateur agréé :</strong> {operator.name}
                            </li>
                            <li>
                              <strong className="text-white">Domaine français certifié :</strong> {operator.domain}
                            </li>
                            <li>
                              <strong className="text-white">Licence officielle ANJ :</strong> {operator.anjLicense}
                            </li>
                            <li>
                              <strong className="text-white">Délai moyen de retrait :</strong> {operator.withdrawalTime}
                            </li>
                            <li>
                              <strong className="text-white">Moyens de dépôt :</strong> {operator.paymentMethods.join(", ")}.
                            </li>
                            <li>
                              <strong className="text-white">Conditions de déblocage :</strong> {operator.wageringRequirements}.
                            </li>
                          </ul>
                        </div>

                        {/* Pros & Cons */}
                        <div className="space-y-2">
                          <h4 className="font-black text-sky-400 uppercase text-[11px] tracking-wider">
                            Analyse de la Rédaction (Points Forts & Limites)
                          </h4>
                          <ul className="space-y-1 text-slate-300">
                            {operator.pros.map((p, i) => (
                              <li key={i} className="flex items-start gap-1.5 text-emerald-300">
                                <Check className="size-3.5 text-emerald-400 shrink-0 mt-0.5" />
                                <span className="text-slate-200">{p}</span>
                              </li>
                            ))}
                            {operator.cons.map((c, i) => (
                              <li key={i} className="flex items-start gap-1.5 text-amber-300">
                                <XIcon className="size-3.5 text-amber-400 shrink-0 mt-0.5" />
                                <span className="text-slate-300">{c}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="mt-4 pt-3 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-2">
                        <p className="text-[11px] text-slate-400 italic">
                          {operator.terms}
                        </p>
                        <a
                          href={operator.ctaUrl}
                          target="_blank"
                          rel="nofollow sponsored noopener noreferrer"
                          className="shrink-0 text-xs font-bold text-sky-400 hover:text-sky-300 inline-flex items-center gap-1"
                        >
                          Accéder à {operator.name} en toute sécurité
                          <ArrowRight className="size-3" />
                        </a>
                      </div>
                    </div>
                  )}

                  {/* Mandatory French Public Health Code bottom notice */}
                  <div className="border-t border-slate-800 bg-[#080e1a] px-4 py-1.5 text-[9px] leading-relaxed text-slate-400 lg:px-6">
                    18+ | Les jeux d’argent et de hasard peuvent être dangereux : pertes d’argent, conflits familiaux, addiction… Retrouvez nos conseils sur <span className="text-white">joueurs-info-service.fr</span> (09-74-75-13-13, appel non surtaxé).
                  </div>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};
