import type { Metadata } from "next";
import { ShieldAlert, PhoneCall, HelpCircle, UserX, Clock, Ban, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Jeu Responsable & Outils ANJ · BetArtists",
  description: "Dispositifs d'aide, auto-exclusion et conseils pour garder le jeu sous contrôle en France (ANJ, Joueurs Info Service, Evalujeu).",
};

export default function SaferGamblingPage() {
  const today = new Date().toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="border-b border-slate-800 pb-4">
        <p className="text-[11px] font-black uppercase tracking-[0.2em] text-sky-400">
          Protection & Prévention Sanitaire
        </p>
        <h1 className="mt-2 text-3xl font-black text-white sm:text-4xl">
          Jeu Responsable & Prévention des Risques
        </h1>
        <p className="mt-2 text-xs text-slate-400">
          Mis à jour le {today} · Cadre légal ANJ
        </p>
      </div>

      {/* Emergency Helpline Box */}
      <div className="mt-6 rounded-2xl border border-amber-500/40 bg-gradient-to-r from-amber-950/50 via-slate-900 to-amber-950/40 p-5 sm:p-6 text-amber-100 shadow-xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="flex size-12 items-center justify-center rounded-2xl bg-amber-400 text-slate-950 font-black shadow-md">
              <PhoneCall className="size-6" />
            </div>
            <div>
              <h2 className="text-lg font-black text-white">Joueurs Info Service</h2>
              <p className="text-xs text-amber-200">
                Service national d&apos;assistance · Écoute confidentielle et gratuite 7j/7 (8h - 2h)
              </p>
            </div>
          </div>
          <a
            href="tel:0974751313"
            className="flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-2.5 text-xs sm:text-sm font-black text-slate-950 hover:bg-amber-300 transition shadow-md shrink-0"
          >
            <span>09 74 75 13 13</span>
            <span className="text-[11px] font-normal">(appel non surtaxé)</span>
          </a>
        </div>
      </div>

      <div className="mt-8 space-y-6 text-xs sm:text-sm leading-relaxed text-slate-300 sm:text-base">
        <p className="text-base font-medium text-white">
          BetArtists promeut une approche éthique et responsable du jeu d&apos;argent. Parier doit impérativement rester une activité de loisir modérée et ne doit jamais mettre en péril l&apos;équilibre financier ou familial du joueur.
        </p>

        {/* Mandatory features */}
        <section className="rounded-2xl border border-slate-800 bg-[#0d1527] p-6 space-y-3">
          <div className="flex items-center gap-3">
            <div className="flex size-9 items-center justify-center rounded-xl bg-blue-500/10 text-sky-400 border border-blue-500/20">
              <Clock className="size-5" />
            </div>
            <h2 className="text-lg font-black text-white">Les outils de modération imposés par l&apos;ANJ</h2>
          </div>
          <p>
            Chaque site agréé en France a l&apos;obligation légale de vous fournir des mécanismes de limitation dès votre inscription :
          </p>
          <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm">
            <li>
              <strong className="text-white">Plafonds automatiques de dépôt hebdomadaire :</strong> Toute demande d&apos;augmentation de plafond ne prend effet qu&apos;après un délai de temporisation légal de 48 heures.
            </li>
            <li>
              <strong className="text-white">Seuil de retrait automatique :</strong> Définissez un montant de gains au-delà duquel vos fonds sont automatiquement transférés vers votre compte bancaire.
            </li>
            <li>
              <strong className="text-white">Minuteur de session :</strong> Affichage en direct du temps passé et des pertes cumulées pendant votre connexion.
            </li>
            <li>
              <strong className="text-white">Période d&apos;auto-exclusion temporaire (Cool-off) :</strong> Verrouillage immédiat de votre compte pour une durée allant de 24h à plusieurs mois.
            </li>
          </ul>
        </section>

        {/* Interdiction de jeux */}
        <section className="rounded-2xl border border-slate-800 bg-[#0d1527] p-6 space-y-3">
          <div className="flex items-center gap-3">
            <div className="flex size-9 items-center justify-center rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/20">
              <UserX className="size-5" />
            </div>
            <h2 className="text-lg font-black text-white">Interdiction Volontaire de Jeux auprès de l&apos;ANJ</h2>
          </div>
          <p>
            Si vous souhaitez bloquer totalement votre accès aux jeux d&apos;argent, l&apos;ANJ gère le fichier national des interdits de jeux. Cette démarche est confidentielle, valable 3 ans minimum et s&apos;applique à l&apos;ensemble des opérateurs agréés en ligne, casinos terrestres et clubs de jeux français.
          </p>
          <div className="pt-2">
            <a
              href="https://anj.fr/demande-dinterdiction-volontaire-de-jeux"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-slate-800 border border-slate-700 px-4 py-2 text-xs font-bold text-sky-400 hover:border-sky-400 transition"
            >
              <Ban className="size-4" />
              Effectuer une démarche d&apos;interdiction officielle sur anj.fr
            </a>
          </div>
        </section>

        {/* Mineurs */}
        <section className="rounded-2xl border border-rose-500/30 bg-rose-950/20 p-6 text-rose-200 space-y-2">
          <h2 className="text-base font-black text-white flex items-center gap-2">
            <Ban className="size-5 text-rose-400" />
            Interdiction formelle aux moins de 18 ans
          </h2>
          <p className="text-xs sm:text-sm leading-relaxed text-rose-200">
            En vertu de l&apos;article L. 320-8 du Code de la sécurité intérieure, les jeux d&apos;argent sont strictement interdits aux mineurs. Ne communiquez jamais vos identifiants à un mineur et activez des solutions de filtrage parental (ex: Net Nanny, Qustodio) pour sécuriser vos appareils partagés.
          </p>
        </section>
      </div>
    </div>
  );
}
