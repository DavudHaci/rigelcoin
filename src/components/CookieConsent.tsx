"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Cookie, ShieldCheck, Check, X } from "lucide-react";

export const CookieConsent: React.FC = () => {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("betartists_cookie_consent");
    if (!consent) {
      setShowBanner(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("betartists_cookie_consent", "accepted");
    setShowBanner(false);
  };

  const handleDecline = () => {
    localStorage.setItem("betartists_cookie_consent", "declined");
    setShowBanner(false);
  };

  if (!showBanner) return null;

  return (
    <div className="fixed bottom-0 inset-x-0 z-50 p-4 sm:p-6 transition-all duration-300">
      <div className="mx-auto max-w-4xl rounded-2xl border border-[var(--border-strong)] bg-[#0c1424]/95 p-4 sm:p-5 shadow-2xl backdrop-blur-md">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-blue-500/20 text-blue-400 mt-0.5">
              <Cookie className="size-5" />
            </div>
            <div className="text-xs leading-relaxed text-slate-300">
              <p className="font-bold text-white text-sm">
                Gestion des cookies & respect de votre vie privée (CNIL / RGPD)
              </p>
              <p className="mt-1">
                BetArtists (betartists.com) utilise des cookies techniques nécessaires au fonctionnement du site et des traceurs de redirection d&apos;affiliation vers les opérateurs agréés ANJ. Vous pouvez accepter ou refuser ces traceurs à tout moment. En savoir plus dans notre{" "}
                <Link href="/cookie-policy" className="text-sky-400 underline hover:text-sky-300">
                  politique des cookies
                </Link>.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 w-full md:w-auto shrink-0 justify-end">
            <button
              onClick={handleDecline}
              type="button"
              className="flex-1 md:flex-none rounded-xl border border-slate-700 bg-slate-800/80 px-4 py-2 text-xs font-semibold text-slate-300 hover:bg-slate-700 transition"
            >
              Refuser tout
            </button>
            <button
              onClick={handleAccept}
              type="button"
              className="flex-1 md:flex-none rounded-xl bg-sky-500 hover:bg-sky-400 px-4 py-2 text-xs font-bold text-slate-950 transition shadow-md flex items-center justify-center gap-1.5"
            >
              <Check className="size-3.5" />
              Accepter & Continuer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
