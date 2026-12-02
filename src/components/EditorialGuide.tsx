import React from "react";
import { FileCheck, Coins, CreditCard, Sliders, Smartphone, ShieldCheck, Scale, Lock } from "lucide-react";

export const EditorialGuide: React.FC = () => {
  return (
    <section id="methodologie" className="scroll-mt-24 mx-auto mt-12 max-w-5xl px-4 sm:px-6">
      <div className="border-t border-slate-800 pt-9">
        <div className="flex flex-col gap-1">
          <p className="text-[11px] font-black uppercase tracking-[0.2em] text-sky-400">
            Cadre Réglementaire & Éthique
          </p>
          <h2 className="max-w-3xl text-2xl font-black leading-tight text-white sm:text-3xl">
            Méthodologie d&apos;Évaluation des Plateformes de Jeux en France
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Notre barème éditorial repose sur 5 piliers stricts garantissant la conformité juridique avec l&apos;ANJ et la protection des joueurs français.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="mt-7 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-slate-800 bg-[#0d1527] p-5 transition-all hover:border-slate-700">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl bg-blue-500/10 text-sky-400 border border-blue-500/20">
                <FileCheck className="size-5" />
              </div>
              <h3 className="text-base font-black text-white">1. Agrément ANJ Obligatoire</h3>
            </div>
            <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-slate-300">
              Chaque opérateur recensé doit obligatoirement détenir un agrément délivré par l&apos;Autorité Nationale des Jeux (ANJ) et opérer sur un nom de domaine strictement en <code className="text-sky-300 bg-slate-800 px-1.5 py-0.5 rounded">.fr</code>. Les casinos non agréés ou basés hors de France sont rigoureusement exclus.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-[#0d1527] p-5 transition-all hover:border-slate-700">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
                <Coins className="size-5" />
              </div>
              <h3 className="text-base font-black text-white">2. Clarté des Bonus & Conditions</h3>
            </div>
            <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-slate-300">
              Nous disséquons les conditions de mise (wagering, cote minimale, délai de validité) pour nous assurer que l&apos;offre de bienvenue n&apos;est pas trompeuse. Les gains nets retirables sont privilégiés dans notre notation.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-[#0d1527] p-5 transition-all hover:border-slate-700">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <CreditCard className="size-5" />
              </div>
              <h3 className="text-base font-black text-white">3. Rapidité & Sécurité des Retraits</h3>
            </div>
            <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-slate-300">
              Les plateformes proposant le virement instantané (fonds reçus sur le compte bancaire en quelques minutes sans frais) obtiennent les meilleures notes. La sécurité des transactions est vérifiée selon les normes bancaires européennes.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-[#0d1527] p-5 transition-all hover:border-slate-700">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/20">
                <Sliders className="size-5" />
              </div>
              <h3 className="text-base font-black text-white">4. Outils de Modération du Joueur</h3>
            </div>
            <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-slate-300">
              Plafonds de dépôts hebdomadaires, minuteurs de session, pauses automatiques et liens d&apos;auto-exclusion ANJ doivent être accessibles directement et sans friction depuis l&apos;espace client du joueur.
            </p>
          </div>
        </div>

        {/* Detailed explanatory text */}
        <div className="mt-7 rounded-2xl border border-slate-800 bg-[#09101d] p-5 sm:p-6 text-xs sm:text-sm leading-relaxed text-slate-300 space-y-3">
          <h4 className="text-sm font-black text-white flex items-center gap-2">
            <Lock className="size-4 text-sky-400" />
            Pourquoi les jeux de casino en ligne ne figurent-ils pas dans ce comparatif ?
          </h4>
          <p>
            En application de la loi française n° 2010-476 du 12 mai 2010 relative à l&apos;ouverture à la concurrence et à la régulation du secteur des jeux d&apos;argent et de hasard en ligne, <strong className="text-white">les jeux de casino en ligne (machines à sous, roulette, blackjack) sont strictement interdits d&apos;exploitation sur le territoire français</strong>.
          </p>
          <p>
            Par conséquent, BetArtists ne référence aucun site de casino illégal. Seules les trois catégories autorisées et encadrées par l&apos;ANJ (Paris Sportifs, Paris Hippiques et Poker en Ligne) sont présentées sur ce portail indépendant.
          </p>
        </div>
      </div>
    </section>
  );
};
