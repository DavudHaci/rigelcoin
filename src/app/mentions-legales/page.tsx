import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/operators";
import { Building, ShieldCheck, Server, UserCheck, FileText } from "lucide-react";

export const metadata: Metadata = {
  title: "Mentions Légales · BetArtists",
  description: "Mentions légales obligatoires (loi LCEN) du portail comparateur BetArtists.",
};

export default function MentionsLegalesPage() {
  const today = new Date().toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="border-b border-slate-800 pb-4">
        <p className="text-[11px] font-black uppercase tracking-[0.2em] text-sky-400">
          Obligation Légale (Loi LCEN n° 2004-575)
        </p>
        <h1 className="mt-2 text-3xl font-black text-white sm:text-4xl">
          Mentions Légales
        </h1>
        <p className="mt-2 text-xs text-slate-400">
          Dernière mise à jour : {today}
        </p>
      </div>

      <div className="mt-8 space-y-6 text-xs sm:text-sm leading-relaxed text-slate-300">
        {/* Éditeur */}
        <section className="rounded-2xl border border-slate-800 bg-[#0d1527] p-6 space-y-3">
          <div className="flex items-center gap-2.5 text-sky-400">
            <Building className="size-5" />
            <h2 className="text-lg font-black text-white">1. Éditeur du site</h2>
          </div>
          <p>
            Le site web <strong className="text-white">{SITE_CONFIG.domain}</strong> est édité par la société :
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong className="text-white">Dénomination sociale :</strong> {SITE_CONFIG.publisher.company}</li>
            <li><strong className="text-white">Forme juridique :</strong> Société par Actions Simplifiée (SAS) au capital de 10 000 €</li>
            <li><strong className="text-white">Siège social :</strong> {SITE_CONFIG.publisher.address}</li>
            <li><strong className="text-white">Immatriculation :</strong> {SITE_CONFIG.publisher.registration}</li>
            <li><strong className="text-white">Courrier électronique :</strong> {SITE_CONFIG.email}</li>
          </ul>
        </section>

        {/* Directeur de la publication */}
        <section className="rounded-2xl border border-slate-800 bg-[#0d1527] p-6 space-y-3">
          <div className="flex items-center gap-2.5 text-sky-400">
            <UserCheck className="size-5" />
            <h2 className="text-lg font-black text-white">2. Directeur de la publication</h2>
          </div>
          <p>
            Le directeur de la publication et responsable éditorial du site est : <strong className="text-white">{SITE_CONFIG.publisher.director}</strong>, en sa qualité de représentant légal de {SITE_CONFIG.publisher.company}.
          </p>
        </section>

        {/* Hébergement */}
        <section className="rounded-2xl border border-slate-800 bg-[#0d1527] p-6 space-y-3">
          <div className="flex items-center gap-2.5 text-sky-400">
            <Server className="size-5" />
            <h2 className="text-lg font-black text-white">3. Hébergement du site</h2>
          </div>
          <p>
            Le site est hébergé par une infrastructure cloud sécurisée de premier plan :
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong className="text-white">Hébergeur :</strong> {SITE_CONFIG.publisher.host}</li>
            <li><strong className="text-white">Adresse de l&apos;hébergeur :</strong> {SITE_CONFIG.publisher.hostAddress}</li>
            <li><strong className="text-white">Site internet :</strong> https://vercel.com</li>
          </ul>
        </section>

        {/* Statut ANJ et nature du service */}
        <section className="rounded-2xl border border-slate-800 bg-[#0d1527] p-6 space-y-3">
          <div className="flex items-center gap-2.5 text-sky-400">
            <ShieldCheck className="size-5" />
            <h2 className="text-lg font-black text-white">4. Statut juridique & Cadre ANJ</h2>
          </div>
          <p>
            BetArtists est un <strong className="text-white">site de comparaison indépendant</strong> et n&apos;est pas un opérateur de jeux d&apos;argent agréé. BetArtists n&apos;exploite aucun logiciel de jeu d&apos;argent, ne collecte aucune mise et ne verse aucun gain.
          </p>
          <p>
            Les opérateurs présentés dans nos classements sont tous titulaires d&apos;un agrément délivré par l&apos;ANJ (Autorité Nationale des Jeux - 99-101 rue Leblanc, 75015 Paris - anj.fr).
          </p>
        </section>

        {/* Affiliation et transparence */}
        <section className="rounded-2xl border border-slate-800 bg-[#0d1527] p-6 space-y-3">
          <div className="flex items-center gap-2.5 text-sky-400">
            <FileText className="size-5" />
            <h2 className="text-lg font-black text-white">5. Déclaration de liens d&apos;intérêt (Affiliation)</h2>
          </div>
          <p>
            En vertu des recommandations de l&apos;Autorité de Régulation Professionnelle de la Publicité (ARPP), des directives Google relatives aux sites d&apos;évaluation et du Code de la consommation français, l&apos;utilisateur est informé que les liens pointant vers les plateformes de jeux sont des liens d&apos;affiliation. BetArtists est susceptible d&apos;être rémunéré pour chaque inscription réalisée via ces liens. Cette relation financière ne modifie pas la rigueur méthodologique de nos tests.
          </p>
        </section>
      </div>
    </div>
  );
}
