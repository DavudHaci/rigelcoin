import React from "react";

interface OperatorLogoProps {
  id: string;
  name: string;
  className?: string;
}

export const OperatorLogo: React.FC<OperatorLogoProps> = ({ id, name, className = "" }) => {
  switch (id) {
    case "winamax":
      return (
        <div className={`flex items-center justify-center font-black tracking-tighter text-white ${className}`}>
          <div className="flex items-center gap-1.5 rounded-lg bg-[#de0012] px-3 py-1.5 shadow-sm">
            <span className="text-lg leading-none font-black italic tracking-widest text-white">W</span>
            <span className="text-sm font-extrabold tracking-wider uppercase text-white">WINAMAX</span>
          </div>
        </div>
      );

    case "betclic":
      return (
        <div className={`flex items-center justify-center ${className}`}>
          <div className="flex items-center rounded-lg bg-[#d9121c] px-3.5 py-1.5 shadow-sm">
            <span className="text-base font-black italic tracking-tight text-white lowercase">betclic</span>
          </div>
        </div>
      );

    case "unibet":
      return (
        <div className={`flex items-center justify-center ${className}`}>
          <div className="flex items-center gap-1 rounded-lg bg-[#005a36] px-3 py-1.5 shadow-sm">
            <span className="flex size-5 items-center justify-center rounded-full bg-[#1b8b42] text-[11px] font-black text-white">U</span>
            <span className="text-sm font-black tracking-widest text-white uppercase">UNIBET</span>
          </div>
        </div>
      );

    case "parions-sport":
      return (
        <div className={`flex items-center justify-center ${className}`}>
          <div className="flex flex-col items-center rounded-lg bg-[#004797] px-3 py-1 shadow-sm">
            <span className="text-[12px] font-black tracking-tight text-white uppercase">PARIONS SPORT</span>
            <span className="text-[9px] font-bold tracking-widest text-[#f5a623] uppercase">EN LIGNE · FDJ</span>
          </div>
        </div>
      );

    case "pmu":
      return (
        <div className={`flex items-center justify-center ${className}`}>
          <div className="flex items-center gap-1.5 rounded-lg bg-[#006f3c] px-3 py-1.5 shadow-sm">
            <svg className="size-4 fill-white" viewBox="0 0 24 24">
              <path d="M21 9c-1.5 0-3-1-4-2-1.5-1.5-2-3-4-3-1.5 0-2 .5-3 1.5L8 7.5C6.5 8 5 9.5 4 11.5c-1 2-1 4.5 0 6.5.5 1 1.5 1.5 2.5 1.5h11c1.5 0 2.5-1 3-2.5.5-1.5.5-3.5.5-5.5v-2.5z" />
            </svg>
            <span className="text-base font-black tracking-wide text-white uppercase">PMU<span className="text-[#a5df26]">.FR</span></span>
          </div>
        </div>
      );

    case "pokerstars":
      return (
        <div className={`flex items-center justify-center ${className}`}>
          <div className="flex items-center gap-1.5 rounded-lg bg-[#111116] border border-white/15 px-3 py-1.5 shadow-sm">
            <div className="relative flex items-center justify-center">
              <svg className="size-5 fill-[#e10600]" viewBox="0 0 24 24">
                <path d="M12 2C9.5 5 5 9.5 5 13.5c0 3 2.5 5.5 5.5 5.5.8 0 1.5-.2 2.2-.5-.4 1.5-1.2 2.5-2.2 3.5h3c.5-.7 1-1.7 1.5-3.5.7.3 1.4.5 2.2.5 3 0 5.5-2.5 5.5-5.5C22.7 9.5 14.5 5 12 2z" />
              </svg>
              <span className="absolute text-[8px] font-black text-white">★</span>
            </div>
            <span className="text-sm font-black tracking-tight text-white">Poker<span className="text-[#e10600]">Stars</span></span>
          </div>
        </div>
      );

    case "zebet":
      return (
        <div className={`flex items-center justify-center ${className}`}>
          <div className="flex items-center gap-1 rounded-lg bg-[#0a0a0d] border border-[#ffcd00]/30 px-3 py-1.5 shadow-sm">
            <span className="text-base font-black italic tracking-tighter text-[#ffcd00]">ZE</span>
            <span className="text-base font-extrabold tracking-tight text-white">bet</span>
          </div>
        </div>
      );

    case "bwin":
      return (
        <div className={`flex items-center justify-center ${className}`}>
          <div className="flex items-center rounded-lg bg-[#141416] border border-white/10 px-3.5 py-1.5 shadow-sm">
            <span className="text-base font-black tracking-normal text-white lowercase">b<span className="text-[#ffc800]">win</span></span>
          </div>
        </div>
      );

    default:
      return (
        <div className={`flex items-center justify-center rounded-lg bg-[var(--muted)] px-3 py-2 text-sm font-bold text-white uppercase ${className}`}>
          {name}
        </div>
      );
  }
};
