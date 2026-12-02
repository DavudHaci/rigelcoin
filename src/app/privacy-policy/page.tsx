import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/operators";

export const metadata: Metadata = {
  title: "Politique de Confidentialité (RGPD) · BetArtists",
  description: "Politique de traitement et protection des données personnelles sur BetArtists.",
};

export default function PrivacyPolicyPage() {
  const today = new Date().toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="border-b border-slate-800 pb-4">
        <p className="text-[11px] font-black uppercase tracking-[0.2em] text-sky-400">
          Protection des Données (RGPD)
        </p>
        <h1 className="mt-2 text-3xl font-black text-white sm:text-4xl">
          Politique de Confidentialité
        </h1>
        <p className="mt-2 text-xs text-slate-400">
          En vigueur au {today} · Conforme Règlement (UE) 2016/679
        </p>
      </div>

      <div className="mt-8 space-y-5 text-xs sm:text-sm leading-relaxed text-slate-300">
        <section className="rounded-2xl border border-slate-800 bg-[#0d1527] p-5 sm:p-6 space-y-2">
          <h2 className="text-base font-black text-white">1. Responsable de traitement</h2>
          <p>
            Le responsable du traitement des données est la société <strong className="text-white">{SITE_CONFIG.publisher.company}</strong>, dont le siège est situé {SITE_CONFIG.publisher.address}. Contact DPO : <strong className="text-white">{SITE_CONFIG.email}</strong>.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-800 bg-[#0d1527] p-5 sm:p-6 space-y-2">
          <h2 className="text-base font-black text-white">2. Données collectées</h2>
          <p>
            Nous limitons strictement la collecte des données au strict nécessaire (principe de minimisation du RGPD) :
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Données fournies volontairement dans le formulaire de contact (nom, adresse email).</li>
            <li>Données techniques de connexion anonymisées (adresse IP masquée, horodatage, navigateur) à des fins statistiques.</li>
            <li>Aucune donnée bancaire, aucun historique de jeu et aucun document d&apos;identité n&apos;est jamais collecté par BetArtists.</li>
          </ul>
        </section>

        <section className="rounded-2xl border border-slate-800 bg-[#0d1527] p-5 sm:p-6 space-y-2">
          <h2 className="text-base font-black text-white">3. Vos droits informatiques et libertés</h2>
          <p>
            Conformément aux articles 15 à 22 du RGPD, vous disposez d&apos;un droit d&apos;accès, de rectification, d&apos;effacement et de portabilité de vos données personnelles. Vous pouvez exercer ces droits en nous adressant une demande par email à <strong className="text-white">{SITE_CONFIG.email}</strong>. Vous conservez également le droit d&apos;introduire une réclamation auprès de la CNIL (Commission Nationale de l&apos;Informatique et des Libertés - cnil.fr).
          </p>
        </section>
      </div>
    </div>
  );
}
