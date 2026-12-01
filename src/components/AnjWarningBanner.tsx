import React from "react";
import { AlertTriangle } from "lucide-react";

export const AnjWarningBanner: React.FC = () => {
  return (
    <div className="sticky top-0 z-50 bg-[#fef3c7] border-b border-amber-300/60 px-4 py-2 text-center text-[11px] leading-snug text-[#78350f] shadow-sm font-semibold">
      <div className="max-w-5xl mx-auto flex items-center justify-center gap-1.5 flex-wrap">
        <AlertTriangle className="size-3.5 text-amber-700 shrink-0 inline" />
        <span>
          « Les jeux d’argent et de hasard peuvent être dangereux : pertes d’argent, conflits familiaux, addiction… Retrouvez nos conseils sur{" "}
          <a
            href="https://www.joueurs-info-service.fr/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold underline underline-offset-2 hover:text-[#451a03]"
          >
            joueurs-info-service.fr
          </a>{" "}
          (09-74-75-13-13, appel non surtaxé). »
        </span>
      </div>
    </div>
  );
};
