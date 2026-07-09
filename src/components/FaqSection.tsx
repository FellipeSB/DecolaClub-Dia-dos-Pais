/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { HelpCircle, ChevronDown, ChevronUp, Plus, Minus } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { FAQ_LIST } from "../constants";

export default function FaqSection() {
  const [openId, setOpenId] = useState<string | null>("faq-1");

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="bg-[#F7F3EE] py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Decorative accent background glows */}
      <div className="absolute top-1/4 right-5 h-64 w-64 rounded-full bg-brand-caramel-light/10 blur-3xl" />
      <div className="absolute bottom-1/4 left-10 h-56 w-56 rounded-full bg-brand-navy-light/30 blur-3xl" />

      <div className="mx-auto max-w-3xl relative z-10 space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-brand-navy-medium">
            <HelpCircle className="h-4.5 w-4.5 text-brand-caramel" />
            TIRA-DÚVIDAS
          </span>
          <h2 className="font-sans text-3xl sm:text-4xl font-extrabold tracking-tight text-brand-navy-dark">
            Perguntas frequentes
          </h2>
          <p className="font-sans text-sm sm:text-base text-brand-text-dark/60 max-w-md mx-auto">
            Ainda com alguma dúvida sobre o Decola Club? Veja as respostas rápidas abaixo.
          </p>
        </div>

        {/* Accordions Container */}
        <div className="space-y-4">
          {FAQ_LIST.map((faq) => {
            const isOpen = openId === faq.id;

            return (
              <div
                key={faq.id}
                className="rounded-2xl border border-brand-navy-medium/10 bg-white shadow-sm overflow-hidden transition-all duration-300 hover:shadow-md hover:border-brand-navy-medium/20"
              >
                {/* Accordion Header Trigger */}
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="flex w-full items-center justify-between gap-4 p-6 text-left focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="font-sans text-base sm:text-lg font-bold text-brand-navy-dark leading-tight hover:text-brand-caramel transition-colors duration-200">
                    {faq.question}
                  </span>
                  
                  {/* Dynamic Chevron / Toggle Icon */}
                  <span className={`flex-shrink-0 rounded-full p-1.5 transition-all duration-300 ${
                    isOpen ? "bg-brand-caramel text-white rotate-180" : "bg-brand-gray-neutral text-brand-green-dark"
                  }`}>
                    <ChevronDown className="h-4 w-4" />
                  </span>
                </button>

                {/* Accordion Content Panel (using motion for height animations) */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      {/* Inner wrapper for padding control */}
                      <div className="px-6 pb-6 pt-1 border-t border-brand-gray-neutral text-sm sm:text-base text-brand-text-dark/80 font-medium leading-relaxed bg-[#F7F3EE]/35">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
