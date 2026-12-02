"use client";

import React, { useState, useEffect } from "react";
import { ShieldAlert, Check, AlertTriangle } from "lucide-react";

export const AgeNotice: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const verified = localStorage.getItem("betartists_age_verified");
    if (!verified) {
      setIsOpen(true);
    }
  }, []);

  const handleConfirm = () => {
    localStorage.setItem("betartists_age_verified", "true");
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md transition-opacity">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="age-notice-title"
        className="relative w-full max-w-sm rounded-3xl border border-slate-700 bg-[#0d1527] p-6 shadow-2xl"
      >
        <div className="flex items-center gap-3">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-sky-500 text-white font-black text-base shadow-md">
            18+
          </div>
          <div>
            <h2 id="age-notice-title" className="text-base font-black text-white">
              Contrôle d&apos;Âge Légal
            </h2>
            <p className="text-[10px] font-black text-sky-400 uppercase tracking-widest">
              Législation ANJ · France
            </p>
          </div>
        </div>

        <p className="mt-3.5 text-xs leading-relaxed text-slate-300">
          Ce site s&apos;adresse exclusivement aux résidents français majeurs (18 ans ou plus). Conformément au Code de la sécurité intérieure, les jeux d&apos;argent sont formellement interdits aux mineurs.
        </p>

        <div className="mt-3 rounded-xl bg-amber-950/40 border border-amber-500/20 p-2.5 text-[11px] text-amber-200 flex items-start gap-2">
          <AlertTriangle className="size-4 text-amber-400 shrink-0 mt-0.5" />
          <span>
            Besoin d&apos;aide ? <strong>09 74 75 13 13</strong> (Joueurs Info Service, appel non surtaxé).
          </span>
        </div>

        <div className="mt-5">
          <button
            onClick={handleConfirm}
            type="button"
            className="w-full cta-button flex items-center justify-center gap-2 rounded-xl py-3 text-xs uppercase tracking-wider"
          >
            <Check className="size-4" />
            <span>J&apos;ai plus de 18 ans — Accéder au comparateur</span>
          </button>
        </div>
      </div>
    </div>
  );
};
