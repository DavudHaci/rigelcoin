"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X, Shield, ChevronRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/operators";

export const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="border-b border-slate-800 bg-[#080e1a]/95 text-slate-100 sticky top-[34px] z-40 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
        {/* Brand Logo */}
        <Link aria-label={`${SITE_CONFIG.brand}, accueil`} href="/" className="group flex items-center gap-3">
          <div className="relative flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 via-sky-500 to-indigo-700 shadow-md transition-transform group-hover:scale-105">
            {/* BetArtists icon */}
            <svg viewBox="0 0 24 24" className="size-5 text-white" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 4h7a4 4 0 0 1 0 8H6z" />
              <path d="M6 12h8a4 4 0 0 1 0 8H6z" />
              <line x1="6" y1="4" x2="6" y2="20" />
            </svg>
            {/* Small French flag pill indicator */}
            <span className="absolute -bottom-1 -right-1 flex h-2 w-3.5 overflow-hidden rounded-[2px] shadow-sm border border-slate-900">
              <span className="w-1/3 bg-[#002395]"></span>
              <span className="w-1/3 bg-white"></span>
              <span className="w-1/3 bg-[#ed2939]"></span>
            </span>
          </div>

          <div className="flex flex-col">
            <span className="text-[1.15rem] font-black leading-none tracking-tight text-white">
              Bet<span className="text-sky-400">Artists</span>
            </span>
            <span className="text-[9px] font-bold uppercase tracking-widest text-slate-400">
              L&apos;Observatoire du Pari · France
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Navigation principale" className="hidden md:flex items-center gap-6 text-sm font-semibold">
          <Link className="text-slate-300 hover:text-sky-400 transition-colors" href="/#selection">
            Classement
          </Link>
          <Link className="text-slate-300 hover:text-sky-400 transition-colors" href="/#comparatif">
            Comparatif
          </Link>
          <Link className="text-slate-300 hover:text-sky-400 transition-colors" href="/#methodologie">
            Méthodologie
          </Link>
          <Link className="text-slate-300 hover:text-sky-400 transition-colors" href="/safer-gambling">
            Jeu Responsable
          </Link>
          <Link className="text-slate-300 hover:text-sky-400 transition-colors" href="/#faq">
            FAQ
          </Link>

          <span className="flex items-center gap-1 rounded-full border border-sky-400/40 bg-sky-950/40 px-2.5 py-0.5 text-[11px] font-black text-sky-400 shadow-sm">
            <Shield className="size-3" />
            18+ ANJ
          </span>
        </nav>

        {/* Mobile menu button */}
        <div className="flex md:hidden items-center gap-2">
          <span className="rounded-full border border-sky-400/40 bg-sky-950/40 px-2 py-0.5 text-[10px] font-black text-sky-400">
            18+
          </span>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 text-slate-300 hover:text-white"
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-800 bg-[#080e1a] px-4 py-4 space-y-3">
          <Link
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm font-semibold text-slate-200 hover:text-sky-400"
            href="/#selection"
          >
            Classement des opérateurs
          </Link>
          <Link
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm font-semibold text-slate-200 hover:text-sky-400"
            href="/#comparatif"
          >
            Tableau comparatif direct
          </Link>
          <Link
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm font-semibold text-slate-200 hover:text-sky-400"
            href="/#methodologie"
          >
            Critères & Méthodologie ANJ
          </Link>
          <Link
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm font-semibold text-amber-300 hover:underline"
            href="/safer-gambling"
          >
            Jeu Responsable & Auto-exclusion
          </Link>
          <Link
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm font-semibold text-slate-200 hover:text-sky-400"
            href="/#faq"
          >
            Foire Aux Questions
          </Link>
          <Link
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm font-semibold text-slate-200 hover:text-sky-400"
            href="/about-us"
          >
            À propos de BetArtists
          </Link>
        </div>
      )}
    </header>
  );
};
