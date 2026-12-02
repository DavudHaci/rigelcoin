import React from "react";
import Link from "next/link";
import { SITE_CONFIG } from "@/data/operators";
import { ShieldCheck, HeartHandshake, PhoneCall } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="mt-16 border-t border-slate-800 bg-[#080e1a] py-12 text-slate-300">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid gap-8 md:grid-cols-[1.3fr_1fr]">
          {/* Brand & Description */}
          <div>
            <Link aria-label={`${SITE_CONFIG.brand}, accueil`} href="/" className="inline-flex items-center gap-2.5">
              <div className="flex size-8 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-sky-500 shadow-md text-white font-black text-sm">
                BA
              </div>
              <span className="text-[1.15rem] font-black leading-none tracking-tight text-white">
                Bet<span className="text-sky-400">Artists</span>
              </span>
            </Link>

            <p className="mt-3.5 max-w-md text-xs sm:text-sm leading-relaxed text-slate-400">
              BetArtists (betartists.com) est le comparateur indépendant de référence des plateformes de jeux d&apos;argent et de hasard en ligne agréées en France par l&apos;ANJ. Notre mission est d&apos;apporter clarté, transparence et sécurité aux parieurs français.
            </p>

            <div className="mt-4 flex items-center gap-2 text-[11px] text-slate-400">
              <span className="inline-block size-2 rounded-full bg-emerald-400"></span>
              <span>Édité par {SITE_CONFIG.publisher.company} · {SITE_CONFIG.publisher.address}</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="grid grid-cols-2 gap-4 text-xs sm:text-sm font-semibold">
            <nav aria-label="Navigation secondaire" className="flex flex-col gap-2.5">
              <span className="text-xs font-black uppercase tracking-wider text-sky-400">Navigation</span>
              <Link className="hover:text-sky-400 transition-colors" href="/#selection">
                Classement ANJ
              </Link>
              <Link className="hover:text-sky-400 transition-colors" href="/#comparatif">
                Tableau comparatif
              </Link>
              <Link className="hover:text-sky-400 transition-colors" href="/#methodologie">
                Méthodologie
              </Link>
              <Link className="hover:text-sky-400 transition-colors" href="/#faq">
                FAQ Réglementation
              </Link>
              <Link className="hover:text-sky-400 transition-colors" href="/about-us">
                À propos de nous
              </Link>
              <Link className="hover:text-sky-400 transition-colors" href="/contact-us">
                Contact & Rédaction
              </Link>
            </nav>

            <nav aria-label="Informations légales et éthiques" className="flex flex-col gap-2.5">
              <span className="text-xs font-black uppercase tracking-wider text-sky-400">Cadre Légal & RGPD</span>
              <Link className="hover:text-sky-400 transition-colors" href="/safer-gambling">
                Jeu responsable
              </Link>
              <Link className="hover:text-sky-400 transition-colors" href="/mentions-legales">
                Mentions légales (LCEN)
              </Link>
              <Link className="hover:text-sky-400 transition-colors" href="/terms-and-conditions">
                Conditions d&apos;utilisation
              </Link>
              <Link className="hover:text-sky-400 transition-colors" href="/privacy-policy">
                Confidentialité & RGPD
              </Link>
              <Link className="hover:text-sky-400 transition-colors" href="/cookie-policy">
                Gestion des cookies
              </Link>
            </nav>
          </div>
        </div>

        {/* Regulatory Badges & Compliance Logos */}
        <div className="mt-8 flex flex-wrap items-center gap-3 border-y border-slate-800 py-4">
          <a
            href="https://anj.fr/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="ANJ - Autorité Nationale des Jeux"
            className="flex h-13 items-center rounded-xl bg-white px-3 transition hover:opacity-90 shadow-sm"
          >
            <img
              src="/compliance/anj.webp"
              alt="ANJ Autorité Nationale des Jeux"
              className="h-9 w-auto max-w-[130px] object-contain"
            />
          </a>

          <a
            href="https://www.joueurs-info-service.fr/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Joueurs Info Service"
            className="flex h-13 items-center rounded-xl bg-white px-3 transition hover:opacity-90 shadow-sm"
          >
            <img
              src="/compliance/joueurs-info-service.png"
              alt="Joueurs Info Service"
              className="h-7 w-auto max-w-[130px] object-contain"
            />
          </a>

          <a
            href="https://www.evalujeu.fr/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Evalujeu"
            className="flex h-13 items-center rounded-xl bg-white px-3 transition hover:opacity-90 shadow-sm"
          >
            <img
              src="/compliance/evalujeu.png"
              alt="Evalujeu"
              className="h-7 w-auto max-w-[130px] object-contain"
            />
          </a>

          <div className="flex items-center gap-2 ml-auto">
            <span
              className="inline-flex size-11 items-center justify-center rounded-full border-2 border-sky-400 text-sm font-black text-sky-400"
              aria-label="Interdit aux mineurs"
            >
              18+
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Interdit aux mineurs
            </span>
          </div>
        </div>

        {/* Mandatory Health Warning Code */}
        <p className="text-pretty mt-5 text-xs leading-relaxed text-amber-200/90 font-medium">
          « Les jeux d’argent et de hasard peuvent être dangereux : pertes d’argent, conflits familiaux, addiction… Retrouvez nos conseils sur{" "}
          <a
            href="https://www.joueurs-info-service.fr/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-white font-bold"
          >
            joueurs-info-service.fr
          </a>{" "}
          (09-74-75-13-13, appel non surtaxé). »
        </p>

        {/* Exclusive ANJ Green Callout */}
        <div className="mt-4 rounded-xl bg-sky-950/60 border border-sky-500/30 px-4 py-3 text-xs sm:text-sm font-semibold leading-relaxed text-sky-200 shadow-sm">
          Tous les liens sortants de ce site mènent exclusivement à des opérateurs légaux, agréés et autorisés par l&apos;ANJ sur le territoire français.
        </div>

        {/* Google Ads & Affiliate Transparency Disclaimer */}
        <p className="mt-4 text-xs leading-relaxed text-slate-400">
          <strong className="text-slate-300">Avertissement légal et déclaration d&apos;affiliation :</strong> Ce site est un portail indépendant d&apos;évaluation. Nous pouvons percevoir une rémunération financière de la part des opérateurs partenaires lorsqu&apos;un utilisateur crée un compte via un lien sur notre site. Cette rémunération n&apos;influence en rien nos évaluations objectives. Les jeux d&apos;argent comportent des risques de pertes financières et ne doivent jamais être considérés comme un investissement ou une source de revenus.
        </p>

        <p className="mt-2 text-xs text-slate-400">
          Aide anonyme et gratuite : <span className="font-bold text-white">09 74 75 13 13</span> (Joueurs Info Service).
        </p>

        {/* Copyright */}
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-2 border-t border-slate-800/80 pt-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {SITE_CONFIG.domain} · {SITE_CONFIG.brand}. Tous droits réservés.</p>
          <div className="flex gap-4">
            <Link href="/mentions-legales" className="hover:text-slate-300">Mentions légales</Link>
            <Link href="/privacy-policy" className="hover:text-slate-300">RGPD</Link>
            <Link href="/cookie-policy" className="hover:text-slate-300">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
