/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MessageSquare, Zap, Clock, Shield } from "lucide-react";
import { motion } from "motion/react";
import { SUPPORT_CARDS_LIST } from "../constants";

const IconMap = {
  support: <MessageSquare className="h-6 w-6 text-brand-navy-dark" />,
  immediate: <Zap className="h-6 w-6 text-brand-green-dark" />,
  lifetime: <Clock className="h-6 w-6 text-brand-caramel" />
};

const ColorMap = {
  support: "bg-brand-navy-light/70 text-brand-navy-dark ring-brand-navy-medium/10",
  immediate: "bg-brand-green-light/80 text-brand-green-dark ring-brand-green-dark/10",
  lifetime: "bg-brand-caramel-light/50 text-brand-caramel ring-brand-caramel/10"
};

export default function SupportSection() {
  return (
    <section className="bg-[#DDE8E1] py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Visual background details */}
      <div className="absolute top-10 left-10 h-32 w-32 rounded-full bg-white/30 blur-2xl" />
      <div className="absolute bottom-10 right-10 h-40 w-40 rounded-full bg-brand-caramel-light/30 blur-2xl" />

      <div className="mx-auto max-w-7xl relative z-10 text-center space-y-12">
        
        {/* Header block */}
        <div className="space-y-3 max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-brand-green-dark">
            <Shield className="h-4.5 w-4.5" />
            CONFIANÇA E COMPROMISSO
          </span>
          <h2 className="font-sans text-3xl sm:text-4xl font-extrabold tracking-tight text-brand-navy-dark">
            Você não estará sozinho(a)
          </h2>
          <p className="font-sans text-sm sm:text-base text-brand-text-dark/70">
            Nossa estrutura foi desenvolvida para que você tenha a melhor experiência possível.
          </p>
        </div>

        {/* Support Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {SUPPORT_CARDS_LIST.map((card, idx) => {
            const icon = IconMap[card.iconType as keyof typeof IconMap];
            const colorClass = ColorMap[card.iconType as keyof typeof ColorMap];

            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white rounded-2xl p-8 text-center sm:text-left flex flex-col items-center sm:items-start space-y-4 shadow-md shadow-brand-navy-dark/5 border border-brand-green-dark/5 hover:shadow-lg hover:scale-[1.01] transition-all duration-300 relative overflow-hidden group"
              >
                {/* Accent colored top line for visual structure */}
                <div className={`absolute top-0 left-0 right-0 h-1 ${
                  idx === 0 ? "bg-brand-navy-dark" : idx === 1 ? "bg-brand-green-dark" : "bg-brand-caramel"
                }`} />

                {/* Circle Icon wrapper */}
                <div className={`rounded-full p-3.5 ring-4 ${colorClass} transition-transform duration-300 group-hover:scale-110`}>
                  {icon}
                </div>

                {/* Text Content */}
                <div className="space-y-2">
                  <h3 className="font-sans text-lg font-bold text-brand-navy-dark">
                    {card.title}
                  </h3>
                  <p className="text-sm text-brand-text-dark/80 leading-relaxed font-medium">
                    {card.text}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Soft reassuring note at the bottom */}
        <p className="text-xs text-brand-text-dark/50 font-semibold max-w-md mx-auto">
          * Suporte focado exclusivamente em dúvidas de acesso e entrega automática dos arquivos. Não oferecemos serviços de alteração ou criação de artes individuais.
        </p>

      </div>
    </section>
  );
}
