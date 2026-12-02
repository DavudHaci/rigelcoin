import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/operators";

export const metadata: Metadata = {
  title: "Conditions Générales d'Utilisation · BetArtists",
  description: "Conditions d'utilisation du portail comparateur indépendant BetArtists.",
};

export default function TermsPage() {
  const today = new Date().toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="border-b border-slate-800 pb-4">
        <p className="text-[11px] font-black uppercase tracking-[0.2em] text-sky-400">
          Cadre Contractuel
        </p>
        <h1 className="mt-2 text-3xl font-black text-white sm:text-4xl">
          Conditions Générales d&apos;Utilisation
        </h1>
        <p className="mt-2 text-xs text-slate-400">
          En vigueur au {today}
        </p>
      </div>

      <div className="mt-8 space-y-5 text-xs sm:text-sm leading-relaxed text-slate-300">
        <section className="rounded-2xl border border-slate-800 bg-[#0d1527] p-5 sm:p-6 space-y-2">
          <h2 className="text-base font-black text-white">1. Objet et acceptation des CGU</h2>
          <p>
            Les présentes Conditions Générales d&apos;Utilisation ont pour objet de définir les modalités de mise à disposition des services du site <strong className="text-white">{SITE_CONFIG.domain}</strong> (ci-après &quot;le Site&quot;). Toute consultation du Site implique l&apos;acceptation pleine et entière des présentes conditions par l&apos;utilisateur, qui déclare être majeur (18 ans révolus).
          </p>
        </section>

        <section className="rounded-2xl border border-slate-800 bg-[#0d1527] p-5 sm:p-6 space-y-2">
          <h2 className="text-base font-black text-white">2. Nature du service de comparaison</h2>
          <p>
            Le Site est un portail éditorial gratuit d&apos;information et de comparaison. Il n&apos;est en aucun cas un opérateur de jeux en ligne. Il ne propose aucune prise de pari, ne gère aucun flux financier et n&apos;ouvre aucun compte de jeu.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-800 bg-[#0d1527] p-5 sm:p-6 space-y-2">
          <h2 className="text-base font-black text-white">3. Relations avec les opérateurs partenaires</h2>
          <p>
            Les fiches comparatives renvoient vers des sites tiers exploités par des opérateurs dûment agréés par l&apos;Autorité Nationale des Jeux (ANJ). L&apos;ouverture d&apos;un compte joueur et la souscription d&apos;offres promotionnelles s&apos;effectuent exclusivement sous la responsabilité de ces opérateurs et selon leurs conditions contractuelles propres.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-800 bg-[#0d1527] p-5 sm:p-6 space-y-2">
          <h2 className="text-base font-black text-white">4. Déclaration d&apos;affiliation (Conformité Google & ARPP)</h2>
          <p>
            Le Site perçoit des commissions d&apos;affiliation de la part des opérateurs présentés. Cette relation commerciale est conforme aux recommandations de l&apos;ARPP et aux consignes Google relatives aux sites de critiques et classements. Elle ne remet pas en cause l&apos;objectivité de nos évaluations.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-800 bg-[#0d1527] p-5 sm:p-6 space-y-2">
          <h2 className="text-base font-black text-white">5. Limitation de responsabilité</h2>
          <p>
            Le Site s&apos;efforce de maintenir à jour les informations relatives aux bonus et aux cotes. Néanmoins, les offres des opérateurs étant dynamiques, seules les conditions affichées sur le site officiel de l&apos;opérateur font foi. Le Site ne saurait être tenu responsable d&apos;éventuelles pertes financières subies sur les plateformes tierces.
          </p>
        </section>
      </div>
    </div>
  );
}
