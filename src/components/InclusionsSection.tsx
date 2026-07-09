/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CheckCircle2, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { INCLUSIONS_LIST } from "../constants";

export default function InclusionsSection() {
  return (
    <section
      id="o-que-esta-incluso"
      className="scroll-mt-16 bg-[#DCE8F0] py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
    >
      {/* Decorative background circle */}
      <div className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-brand-caramel/10 blur-2xl" />
      <div className="absolute top-10 right-10 h-64 w-64 rounded-full bg-brand-green-light/25 blur-3xl" />

      <div className="mx-auto max-w-4xl relative z-10 text-center space-y-12">
        
        {/* Header Block */}
        <div className="space-y-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-brand-navy-medium">
            <Sparkles className="h-4 w-4 text-brand-caramel" />
            CONTEÚDO COMPLETO
          </span>
          <h2 className="font-sans text-3xl sm:text-4xl font-extrabold tracking-tight text-brand-navy-dark">
            Tudo o que está incluso no Decola Club
          </h2>
          <p className="font-sans text-lg font-semibold text-brand-caramel">
            Edição Especial Dia dos Pais 2026
          </p>
        </div>

        {/* Content Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-3xl p-6 sm:p-10 md:p-12 shadow-xl shadow-brand-navy-dark/5 border border-brand-navy-light relative overflow-hidden"
        >
          {/* Subtle top indicator border in caramel */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-brand-caramel" />

          {/* Checklist Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5 text-left">
            {INCLUSIONS_LIST.map((item) => (
              <div
                key={item.id}
                className="flex items-start gap-3.5 group p-2.5 rounded-xl hover:bg-brand-bege-light/60 transition-colors duration-200"
              >
                <div className="flex-shrink-0 mt-0.5 rounded-full bg-brand-green-light p-1 text-brand-green-dark">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <span className="text-sm sm:text-base font-medium text-brand-text-dark leading-snug">
                  {item.isExclusive && (
                    <span className="inline-flex items-center gap-0.5 rounded-md bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-300 text-brand-navy-dark px-1.5 py-0.5 text-[9px] font-black uppercase tracking-wider shadow-sm mr-2 align-middle border border-amber-600/30">
                      ★ EXCLUSIVO
                    </span>
                  )}
                  {item.text}
                </span>
              </div>
            ))}
          </div>

          {/* Caramel Divider line */}
          <div className="my-8 h-px bg-gradient-to-r from-transparent via-brand-caramel-light to-transparent" />

          {/* Bottom Statement */}
          <p className="font-sans text-base sm:text-lg font-semibold text-brand-navy-medium max-w-2xl mx-auto italic">
            “Tudo pensado para você ganhar tempo na criação e focar no que mais importa: vender.”
          </p>

        </motion.div>

      </div>
    </section>
  );
}
