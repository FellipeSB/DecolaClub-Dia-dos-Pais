/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Shield, Sparkles, Check, Info } from "lucide-react";
import { motion } from "motion/react";
import { CHECKOUT_LINK } from "../constants";

export default function OfferSection() {
  return (
    <section className="bg-brand-gray-neutral py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Subtle decorative glows */}
      <div className="absolute top-1/2 left-10 h-72 w-72 rounded-full bg-brand-caramel/10 blur-3xl" />
      <div className="absolute -right-20 top-10 h-80 w-80 rounded-full bg-brand-navy-medium/10 blur-3xl" />

      <div className="mx-auto max-w-4xl relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative bg-brand-navy-dark text-white rounded-3xl p-8 sm:p-12 md:p-16 text-center shadow-2xl shadow-brand-navy-dark/30 overflow-hidden border border-brand-navy-medium/30"
        >
          {/* Subtle stylish corner background graphic */}
          <div className="absolute -top-12 -right-12 h-40 w-40 rounded-full bg-brand-caramel/15 blur-xl" />
          <div className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-brand-green-dark/20 blur-xl" />

          {/* Tag above */}
          <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-green-dark/80 border border-brand-green-light/20 px-4.5 py-1.5 text-xs font-bold uppercase tracking-widest text-brand-green-light shadow-sm">
            <Sparkles className="h-4.5 w-4.5 text-brand-caramel-light" />
            ACESSO IMEDIATO
          </div>

          {/* Headers */}
          <div className="mt-6 space-y-2">
            <h2 className="font-sans text-4xl sm:text-5xl font-extrabold tracking-tight text-brand-bege-light">
              Decola Club
            </h2>
            <p className="font-sans text-xl sm:text-2xl font-bold text-brand-caramel-light tracking-tight">
              Edição Especial Dia dos Pais 2026
            </p>
          </div>

          {/* Subtext */}
          <p className="mt-4 max-w-xl mx-auto text-sm sm:text-base text-[#F7F3EE]/80 font-medium">
            Tudo o que você precisa para criar produtos, divulgar e vender no Dia dos Pais.
          </p>

          {/* Pricing Card Section */}
          <div className="my-10 max-w-xs mx-auto bg-brand-navy-medium/30 rounded-2xl p-6 border border-brand-navy-medium/20 backdrop-blur-sm">
            <p className="text-sm font-semibold tracking-wide text-white/50 line-through">
              De R$ 99,90
            </p>
            <div className="flex items-center justify-center gap-1.5 mt-2">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-caramel-light bg-brand-caramel/25 px-2 py-0.5 rounded">
                por apenas
              </span>
            </div>
            <p className="text-5xl sm:text-6xl font-extrabold tracking-tight text-brand-caramel mt-2.5 drop-shadow-sm">
              R$ 69,90
            </p>
            <div className="mt-3 flex items-center justify-center gap-1.5 text-xs font-semibold text-brand-bege-light/80">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-caramel" />
              Pagamento único
              <span className="h-1.5 w-1.5 rounded-full bg-brand-caramel" />
              Acesso vitalício
            </div>
          </div>

          {/* Checkout CTA Button */}
          <div className="space-y-4 max-w-md mx-auto">
            {/* 
              ATTENTION USER: 
              To change your checkout redirection link, replace the value in constants.ts 
              or replace the `CHECKOUT_LINK` variable below with your actual URL.
            */}
            <a
              href={CHECKOUT_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex w-full items-center justify-center rounded-2xl animate-gold-button py-5 text-lg font-black tracking-widest text-center"
            >
              QUERO ENTRAR NO DECOLA CLUB
            </a>

            {/* Confirmation badge */}
            <p className="text-xs sm:text-sm text-[#F7F3EE]/70 font-medium flex items-center justify-center gap-2">
              <Shield className="h-4 w-4 text-brand-green-light" />
              Você recebe o acesso imediatamente após a confirmação do pagamento.
            </p>
          </div>

          {/* Secure elements badges */}
          <div className="mt-10 pt-8 border-t border-brand-navy-medium/20 grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs text-[#F7F3EE]/55 font-medium">
            <div className="flex items-center justify-center gap-1.5">
              <Info className="h-3.5 w-3.5 text-brand-caramel" />
              <span>Compra 100% Segura</span>
            </div>
            <div className="flex items-center justify-center gap-1.5">
              <Info className="h-3.5 w-3.5 text-brand-caramel" />
              <span>Plataforma Certificada</span>
            </div>
            <div className="hidden sm:flex items-center justify-center gap-1.5 col-span-2 sm:col-span-1">
              <Info className="h-3.5 w-3.5 text-brand-caramel" />
              <span>Downloads Rápidos</span>
            </div>
          </div>

        </motion.div>
      </div>
    </section>
  );
}
