"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { FAQ_ITEMS, SITE_CONFIG } from "@/data/operators";

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <section id="faq" className="scroll-mt-24 mx-auto mt-12 max-w-5xl px-4 pb-8 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="border-t border-slate-800 pt-9">
        <div className="flex flex-col gap-1">
          <p className="text-[11px] font-black uppercase tracking-[0.2em] text-sky-400">
            Foire Aux Questions · Réglementation
          </p>
          <h2 className="text-2xl font-black text-white sm:text-3xl">
            Questions Fréquemment Posées
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-slate-300">
            Toutes les réponses sur la légalité, l&apos;ANJ et le fonctionnement de notre comparateur.
          </p>
        </div>

        <div className="mt-6 space-y-3" aria-label="Liste des questions fréquentes">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className="overflow-hidden rounded-2xl border border-slate-800 bg-[#0d1527] transition-colors hover:border-slate-700"
              >
                <h3>
                  <button
                    onClick={() => toggleItem(index)}
                    aria-expanded={isOpen}
                    type="button"
                    className="flex w-full items-center justify-between gap-4 p-4 text-left font-bold text-sm sm:text-base text-white transition hover:text-sky-400"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`size-4 shrink-0 text-sky-400 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </h3>

                {isOpen && (
                  <div className="border-t border-slate-800/80 px-4 pb-4 pt-2.5 text-xs sm:text-sm leading-relaxed text-slate-300">
                    <p>{item.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
