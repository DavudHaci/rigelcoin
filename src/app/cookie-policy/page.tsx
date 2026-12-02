import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/operators";

export const metadata: Metadata = {
  title: "Gestion des Cookies & Traceurs · BetArtists",
  description: "Politique relative aux cookies et traceurs conformément aux lignes directrices de la CNIL.",
};

export default function CookiePolicyPage() {
  const today = new Date().toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="border-b border-slate-800 pb-4">
        <p className="text-[11px] font-black uppercase tracking-[0.2em] text-sky-400">
          Recommandations CNIL & RGPD
        </p>
        <h1 className="mt-2 text-3xl font-black text-white sm:text-4xl">
          Politique des Cookies
        </h1>
        <p className="mt-2 text-xs text-slate-400">
          En vigueur au {today}
        </p>
      </div>

      <div className="mt-8 space-y-5 text-xs sm:text-sm leading-relaxed text-slate-300">
        <section className="rounded-2xl border border-slate-800 bg-[#0d1527] p-5 sm:p-6 space-y-2">
          <h2 className="text-base font-black text-white">1. Qu&apos;est-ce qu&apos;un cookie ?</h2>
          <p>
            Un cookie est un traceur informatique déposé ou lu sur votre appareil lors de votre navigation sur le web. Il permet de mémoriser vos choix (comme l&apos;acceptation de la majorité 18+) ou de mesurer les flux de redirection vers nos partenaires.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-800 bg-[#0d1527] p-5 sm:p-6 space-y-2">
          <h2 className="text-base font-black text-white">2. Catégories de cookies utilisés</h2>
          <div className="space-y-3">
            <div>
              <h3 className="font-bold text-white text-xs sm:text-sm">A. Cookies techniques essentiels :</h3>
              <p className="text-xs text-slate-400 mt-1">
                Indispensables au fonctionnement du site, ils mémorisent la validation de votre accès 18+ et vos préférences de consentement afin de ne pas vous solliciter à chaque chargement de page.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-white text-xs sm:text-sm">B. Traceurs de redirection d&apos;affiliation :</h3>
              <p className="text-xs text-slate-400 mt-1">
                Lorsque vous cliquez sur un bouton &quot;Visiter le site&quot;, un paramètre d&apos;attribution anonyme est transmis à la plateforme agréée partenaire afin d&apos;identifier l&apos;origine de votre visite. Ces traceurs ne collectent aucune donnée personnelle identifiable.
              </p>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-800 bg-[#0d1527] p-5 sm:p-6 space-y-2">
          <h2 className="text-base font-black text-white">3. Comment modifier vos préférences ?</h2>
          <p>
            Vous pouvez à tout moment configurer les paramètres de votre navigateur pour bloquer les cookies ou supprimer l&apos;historique de navigation. La désactivation des cookies n&apos;altère pas la consultation des fiches comparatives de notre observatoire.
          </p>
        </section>
      </div>
    </div>
  );
}
