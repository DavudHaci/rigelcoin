import React from "react";
import { ShieldCheck, Scale, AlertCircle, Award, CheckCircle2, Info, ArrowDown } from "lucide-react";
import { SITE_CONFIG } from "@/data/operators";

export const Hero: React.FC = () => {
  const today = new Date().toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="mx-auto max-w-5xl px-4 pt-6 sm:px-6 sm:pt-9">
      {/* Top Meta Header */}
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between sm:gap-3">
        <div className="flex items-center gap-2">
          <span className="flex size-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <p className="text-[11px] font-black uppercase tracking-[0.2em] text-sky-400">
            Guide Indépendant · France (ANJ)
          </p>
        </div>
        <p className="text-[11px] font-medium text-slate-400">
          Relecture éditoriale au {today}
        </p>
      </div>

      {/* Main Title */}
      <h1 className="mt-3.5 max-w-4xl text-2xl font-black leading-[1.25] tracking-tight text-white sm:text-3xl lg:text-4xl">
        Classement des Meilleures Plateformes de Jeux en Ligne en France
      </h1>

      {/* Subtitle */}
      <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
        BetArtists analyse et compare les sites de jeux d&apos;argent en ligne agréés par l&apos;<strong>ANJ</strong> (Autorité Nationale des Jeux). Chaque plateforme est rigoureusement évaluée sur la rapidité des retraits, la transparence des bonus, l&apos;ergonomie mobile et le respect des outils de jeu responsable.
      </p>

      {/* Key Pill Badges */}
      <ul className="mt-4 flex flex-wrap gap-2.5">
        <li className="flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-950/30 px-3.5 py-1 text-[12px] font-bold text-emerald-300 shadow-sm">
          <ShieldCheck className="size-3.5 text-emerald-400" />
          Opérateurs 100 % Agréés ANJ
        </li>
        <li className="flex items-center gap-1.5 rounded-full border border-sky-500/30 bg-sky-950/30 px-3.5 py-1 text-[12px] font-bold text-sky-300 shadow-sm">
          <Scale className="size-3.5 text-sky-400" />
          100 % Légal en France (.fr)
        </li>
        <li className="flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-950/30 px-3.5 py-1 text-[12px] font-bold text-amber-300 shadow-sm">
          <AlertCircle className="size-3.5 text-amber-400" />
          18+ Jouez Responsable
        </li>
        <li className="flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-800/60 px-3.5 py-1 text-[12px] font-bold text-slate-300 shadow-sm">
          <Award className="size-3.5 text-slate-400" />
          Comparateur Indépendant
        </li>
      </ul>

      {/* Google Ads & French Transparency Mandatory Affiliate Disclosure Box */}
      <div className="mt-5 rounded-2xl border border-sky-500/20 bg-gradient-to-r from-sky-950/40 via-blue-950/30 to-slate-900/40 p-4 text-xs leading-relaxed text-slate-300 shadow-sm">
        <div className="flex items-start gap-2.5">
          <Info className="size-4 text-sky-400 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold text-white uppercase text-[10px] tracking-wider block mb-0.5">
              Transparence & Divulgation d&apos;affiliation (Conformité Google & Droit Français)
            </span>
            <p className="text-[11px] text-slate-300">
              BetArtists (betartists.com) est un portail gratuit d&apos;information et de comparaison. Les liens sortants vers les opérateurs de jeux sont des liens d&apos;affiliation : nous pouvons percevoir une commission de la part des partenaires lorsque vous ouvrez un compte. Ces partenariats financent nos analyses mais n&apos;influencent en aucun cas l&apos;objectivité de nos critères ni les notes sur 10. Les jeux d&apos;argent ne garantissent aucun gain et comportent des risques de pertes financières.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
