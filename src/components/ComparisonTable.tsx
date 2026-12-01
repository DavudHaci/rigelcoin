import React from "react";
import { OPERATORS } from "@/data/operators";
import { OperatorLogo } from "./OperatorLogo";
import { Check, Clock, ExternalLink, ShieldCheck, Zap } from "lucide-react";

export const ComparisonTable: React.FC = () => {
  return (
    <section id="comparatif" className="scroll-mt-24 mx-auto mt-10 max-w-5xl px-4 sm:px-6">
      <div className="border-t border-slate-800 pt-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <p className="text-[11px] font-black uppercase tracking-[0.2em] text-sky-400">
              Analyse Comparative Directe
            </p>
            <h2 className="mt-1 text-2xl font-black text-white sm:text-3xl">
              Tableau Comparatif des Opérateurs Agréés ANJ
            </h2>
          </div>
          <p className="text-xs text-slate-400">
            Comparatif basé sur les données officielles 2026
          </p>
        </div>

        {/* Responsive Table Wrapper */}
        <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-800 bg-[#0d1527] shadow-xl">
          <table className="w-full min-w-[700px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 bg-[#09101d] text-[11px] font-bold uppercase tracking-wider text-slate-400">
                <th className="p-3.5 pl-4">Opérateur</th>
                <th className="p-3.5">Note globale</th>
                <th className="p-3.5">Offre de Bienvenue</th>
                <th className="p-3.5">Délai de Retrait</th>
                <th className="p-3.5">Dépôt Min.</th>
                <th className="p-3.5">Agrément ANJ</th>
                <th className="p-3.5 pr-4 text-center">Accès</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70 text-slate-300">
              {OPERATORS.map((op) => (
                <tr key={op.id} className="hover:bg-slate-800/30 transition-colors">
                  <td className="p-3.5 pl-4 font-bold text-white">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-black text-slate-400 w-4">#{op.rank}</span>
                      <OperatorLogo id={op.id} name={op.name} className="scale-90 origin-left" />
                    </div>
                  </td>
                  <td className="p-3.5 font-bold">
                    <span className="text-sm font-black text-sky-400">{op.rating.toFixed(1)}</span>
                    <span className="text-slate-400 text-[10px]"> / 10</span>
                  </td>
                  <td className="p-3.5">
                    <span className="font-semibold text-white block">{op.bonusHighlight}</span>
                    <span className="text-[10px] text-slate-400 line-clamp-1">{op.wageringRequirements}</span>
                  </td>
                  <td className="p-3.5">
                    <div className="flex items-center gap-1.5">
                      {op.instantWithdrawal ? (
                        <span className="inline-flex items-center gap-1 text-emerald-400 font-semibold">
                          <Zap className="size-3 text-emerald-400" />
                          Instantané
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-slate-300">
                          <Clock className="size-3 text-slate-400" />
                          {op.withdrawalTime}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="p-3.5 font-semibold text-white">
                    {op.minDeposit} €
                  </td>
                  <td className="p-3.5 text-[10px] text-slate-400 font-mono">
                    {op.anjLicense.split(" / ")[0]}
                  </td>
                  <td className="p-3.5 pr-4 text-center">
                    <a
                      href={op.ctaUrl}
                      target="_blank"
                      rel="nofollow sponsored noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full bg-sky-500 hover:bg-sky-400 px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-wide text-slate-950 transition shadow-sm"
                    >
                      <span>Visiter</span>
                      <ExternalLink className="size-2.5" />
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2.5 text-[10px] text-slate-400 text-right">
          * Les liens de ce tableau sont des liens d&apos;affiliation conformes aux directives Google Ads et ANJ. 18+.
        </p>
      </div>
    </section>
  );
};
