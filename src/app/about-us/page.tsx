import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Award, HeartHandshake, Eye, CheckCircle2 } from "lucide-react";
import { SITE_CONFIG } from "@/data/operators";

export const metadata: Metadata = {
  title: "À propos · BetArtists",
  description: "Découvrez la mission, la déontologie et les standards d'évaluation indépendante de BetArtists en France.",
};

export default function AboutUsPage() {
  const today = new Date().toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="border-b border-slate-800 pb-4">
        <p className="text-[11px] font-black uppercase tracking-[0.2em] text-sky-400">
          Présentation & Ligne Éditoriale
        </p>
        <h1 className="mt-2 text-3xl font-black text-white sm:text-4xl">
          À Propos de BetArtists
        </h1>
        <p className="mt-2 text-xs text-slate-400">
          Mis à jour le {today}
        </p>
      </div>

      <div className="mt-8 space-y-6 text-xs sm:text-sm leading-relaxed text-slate-300 sm:text-base">
        <p className="text-base sm:text-lg font-medium text-white">
          BetArtists (betartists.com) est un observatoire et comparateur indépendant spécialisé dans l&apos;analyse des plateformes de jeux d&apos;argent et de hasard régulées par l&apos;<strong>Autorité Nationale des Jeux (ANJ)</strong> en France.
        </p>

        <section className="rounded-2xl border border-slate-800 bg-[#0d1527] p-6 space-y-3">
          <div className="flex items-center gap-3">
            <div className="flex size-9 items-center justify-center rounded-xl bg-blue-500/10 text-sky-400 border border-blue-500/20">
              <Eye className="size-5" />
            </div>
            <h2 className="text-lg font-black text-white">Transparence du Modèle Économique (Google & ARPP)</h2>
          </div>
          <p>
            Le service proposé sur BetArtists est 100 % gratuit pour les utilisateurs. Pour financer le travail d&apos;enquête, les tests techniques et l&apos;hébergement, nous utilisons un modèle de rémunération à la performance (affiliation).
          </p>
          <p>
            Lorsqu&apos;un utilisateur ouvre un compte chez un opérateur agréé en passant par l&apos;un de nos liens de suivi, cet opérateur peut nous reverser une commission. Conformément à notre charte éthique :
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
            <li><strong className="text-white">Indépendance éditoriale :</strong> Aucun montant de commission ne peut acheter une meilleure note sur 10 ni masquer les points faibles d&apos;un opérateur.</li>
            <li><strong className="text-white">Sélection stricte :</strong> Un opérateur non titulaire d&apos;un agrément ANJ actif ne sera JAMAIS listé sur notre site, quel que soit son budget.</li>
            <li><strong className="text-white">Balises d&apos;affiliation :</strong> Tous nos liens sortants sont balisés <code className="text-sky-300 bg-slate-800 px-1 rounded">rel=&quot;nofollow sponsored&quot;</code> conformément aux directives de Google.</li>
          </ul>
        </section>

        <section className="rounded-2xl border border-slate-800 bg-[#0d1527] p-6 space-y-3">
          <div className="flex items-center gap-3">
            <div className="flex size-9 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <ShieldCheck className="size-5" />
            </div>
            <h2 className="text-lg font-black text-white">Respect Scrupuleux de la Législation Française</h2>
          </div>
          <p>
            En France, la publicité pour les jeux d&apos;argent est strictement encadrée par le Code de la sécurité intérieure et les lignes directrices de l&apos;ANJ. BetArtists applique rigoureusement ces règles :
          </p>
          <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm">
            <li>Interdiction stricte d&apos;accès aux mineurs de moins de 18 ans (filtre et message d&apos;avertissement systématique).</li>
            <li>Rappel permanent du message de prévention sanitaire et du numéro vert d&apos;aide (09 74 75 13 13).</li>
            <li>Exclusion totale des jeux de casino en ligne (machines à sous, roulette virtuelle) non autorisés en France.</li>
          </ul>
        </section>
      </div>
    </div>
  );
}
