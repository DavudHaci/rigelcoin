"use client";

import React, { useState } from "react";
import { HelpCircle, CheckCircle, AlertTriangle, ArrowRight, RotateCcw } from "lucide-react";

export const SelfAssessmentWidget: React.FC = () => {
  const [answers, setAnswers] = useState<Record<number, boolean | null>>({
    0: null,
    1: null,
    2: null,
  });

  const questions = [
    "Avez-vous déjà parié ou joué de l'argent initialement prévu pour vos charges ou votre loyer ?",
    "Ressentez-vous parfois le besoin urgent de rejouer immédiatement pour tenter de « vous refaire » après une perte ?",
    "Avez-vous déjà dissimulé à vos proches les sommes que vous consacrez aux jeux d'argent ?",
  ];

  const handleSelect = (qIdx: number, val: boolean) => {
    setAnswers((prev) => ({ ...prev, [qIdx]: val }));
  };

  const handleReset = () => {
    setAnswers({ 0: null, 1: null, 2: null });
  };

  const isCompleted = Object.values(answers).every((val) => val !== null);
  const yesCount = Object.values(answers).filter((v) => v === true).length;

  return (
    <section className="mx-auto mt-10 max-w-5xl px-4 sm:px-6">
      <div className="rounded-3xl border border-slate-800 bg-gradient-to-br from-[#0c1529] via-[#091122] to-[#070d1a] p-6 sm:p-8 shadow-2xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-5">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-2xl bg-sky-500/10 border border-sky-500/20 text-sky-400">
              <HelpCircle className="size-6" />
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-wider text-sky-400">
                Outil d&apos;auto-évaluation ANJ
              </p>
              <h3 className="text-lg font-black text-white sm:text-xl">
                Le jeu reste-t-il sous votre contrôle ?
              </h3>
            </div>
          </div>
          <a
            href="https://www.evalujeu.fr/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-bold text-sky-400 hover:text-sky-300 underline underline-offset-2 flex items-center gap-1"
          >
            Test complet sur Evalujeu.fr
            <ArrowRight className="size-3" />
          </a>
        </div>

        {/* 3 Quick Questions */}
        <div className="mt-6 space-y-4">
          {questions.map((question, idx) => (
            <div
              key={idx}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-slate-800/80 bg-[#0f1a30]/60 p-4 transition-colors hover:border-slate-700"
            >
              <p className="text-sm font-medium text-slate-200 sm:max-w-xl">
                <span className="font-bold text-sky-400 mr-2">{idx + 1}.</span>
                {question}
              </p>
              <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
                <button
                  type="button"
                  onClick={() => handleSelect(idx, true)}
                  className={`rounded-xl px-4 py-1.5 text-xs font-bold transition ${
                    answers[idx] === true
                      ? "bg-amber-500 text-slate-950 shadow-md"
                      : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                  }`}
                >
                  Oui
                </button>
                <button
                  type="button"
                  onClick={() => handleSelect(idx, false)}
                  className={`rounded-xl px-4 py-1.5 text-xs font-bold transition ${
                    answers[idx] === false
                      ? "bg-emerald-500 text-slate-950 shadow-md"
                      : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                  }`}
                >
                  Non
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Assessment Result */}
        {isCompleted && (
          <div className="mt-6 animate-fadeIn rounded-2xl border border-slate-700 bg-[#13223f] p-5">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                {yesCount > 0 ? (
                  <AlertTriangle className="size-6 text-amber-400 shrink-0 mt-0.5" />
                ) : (
                  <CheckCircle className="size-6 text-emerald-400 shrink-0 mt-0.5" />
                )}
                <div>
                  <h4 className="text-sm font-black text-white">
                    {yesCount > 0
                      ? "Attention : Vos réponses indiquent des signaux de risque"
                      : "Pratique récréative préservée"}
                  </h4>
                  <p className="mt-1 text-xs text-slate-300 leading-relaxed">
                    {yesCount > 0
                      ? "Avoir répondu « Oui » à une ou plusieurs questions suggère que le jeu prend une place excessive dans votre quotidien. Nous vous recommandons d'activer immédiatement des plafonds de dépôt stricts ou de contacter Joueurs Info Service (09 74 75 13 13)."
                      : "Vos réponses suggèrent une pratique maîtrisée. Continuez à utiliser les outils de limites de temps et de dépôt pour que le jeu demeure un simple plaisir."}
                  </p>
                </div>
              </div>
              <button
                onClick={handleReset}
                type="button"
                className="shrink-0 flex items-center gap-1 text-xs text-slate-400 hover:text-white underline"
              >
                <RotateCcw className="size-3" />
                Recommencer
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
