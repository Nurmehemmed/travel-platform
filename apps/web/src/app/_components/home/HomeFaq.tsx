"use client";

import React from "react";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

interface HomeFaqProps {
  openFaq: number | null;
  setOpenFaq: React.Dispatch<React.SetStateAction<number | null>>;
}

export const HomeFaq: React.FC<HomeFaqProps> = ({ openFaq, setOpenFaq }) => {
  const { t } = useLanguage();

  const faqs = [
    { question: t.faq.q1, answer: t.faq.a1 },
    { question: t.faq.q2, answer: t.faq.a2 },
    { question: t.faq.q3, answer: t.faq.a3 },
    { question: t.faq.q5, answer: t.faq.a5 },
  ];

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="mx-auto w-full max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-sans text-2xl sm:text-3xl font-semibold tracking-wide text-ink-heading uppercase">
            {t.faq.title}
          </h2>
        </div>

        <div className="divide-y divide-slate-100 border-y border-slate-100">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={faq.question}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full text-start py-5 flex items-center justify-between gap-4 cursor-pointer focus:outline-none group"
                  aria-expanded={isOpen}
                >
                  <span
                    className={`font-sans text-base font-medium transition-colors ${
                      isOpen
                        ? "text-cobalt"
                        : "text-ink-heading group-hover:text-cobalt"
                    }`}
                  >
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-cobalt" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="pb-5 text-sm text-ink-muted leading-relaxed">
                    {faq.answer}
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
