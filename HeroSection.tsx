/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { ArrowRight, Zap, Layers, ShieldCheck, Image as ImageIcon } from "lucide-react";
import { motion } from "motion/react";
import Logo from "./Logo";
import { EXPERT_IMAGE_PLACEHOLDER } from "../constants";

export default function HeroSection() {
  const [bgError, setBgError] = useState(false);

  const handleScrollToInclusions = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const targetElement = document.getElementById("o-que-esta-incluso");
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative bg-brand-navy-dark px-4 py-6 md:py-12 flex flex-col justify-between min-h-[92vh] sm:min-h-[95vh] md:min-h-screen">
      {/* Decorative top ambient light */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-40 w-full max-w-lg bg-brand-caramel/15 blur-3xl pointer-events-none" />

      {/* Main Container optimized for Mobile */}
      <div className="mx-auto w-full max-w-md md:max-w-xl flex flex-col flex-1 justify-between gap-6 relative z-10">
        
        {/* Rounded Vertical Image & Branding Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="relative aspect-[3/4] sm:aspect-[4/5] md:aspect-[3/4] w-full rounded-[2rem] overflow-hidden bg-brand-navy-dark shadow-2xl border border-white/5 flex flex-col justify-end p-6 sm:p-8"
        >
          {/* Background image / placeholder fallback */}
          <div className="absolute inset-0 z-0">
            {!bgError ? (
              <img
                src={EXPERT_IMAGE_PLACEHOLDER}
                alt="Expert segurando cestas de presente Dia dos Pais"
                onError={() => setBgError(true)}
                className="w-full h-full object-cover object-center sm:object-top transition-transform duration-700 hover:scale-105"
                referrerPolicy="no-referrer"
                fetchPriority="high"
                loading="eager"
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-navy-dark via-brand-navy-medium to-[#023D6D] flex flex-col items-center justify-center p-6 text-center">
                <div className="rounded-full bg-white/10 p-3 mb-2 backdrop-blur-sm">
                  <ImageIcon className="h-8 w-8 text-brand-caramel-light" />
                </div>
                <p className="font-mono text-[10px] text-brand-caramel-light/80 leading-relaxed uppercase">
                  FOTO DO EXPERT<br />
                  <span className="underline">public/images/expert-cestas.webp</span>
                </p>
              </div>
            )}

            {/* High-contrast smooth overlay gradient from image to black-navy */}
            <div className="absolute inset-0 bg-gradient-to-t from-brand-navy-dark via-brand-navy-dark/40 to-transparent z-10" />
            <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-brand-navy-dark to-transparent z-10" />
          </div>

          {/* Branding and Main Title Overlaid on the lower half of the image */}
          <div className="relative z-20 space-y-4 text-center mt-auto">
            {/* Logo replacement for Decola Club text as requested */}
            <div className="flex justify-center scale-90 sm:scale-100 transition-transform">
              <Logo light={true} className="drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)]" />
            </div>

            {/* Headline / Special Edition Subtitle */}
            <div className="space-y-1">
              <span className="inline-block rounded-full bg-brand-caramel/90 px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-widest text-white shadow-sm">
                EDIÇÃO DIA DOS PAIS 2026
              </span>
            </div>
          </div>
        </motion.div>

        {/* Content text from middle down (outside the vertical image card) */}
        <div className="space-y-5 text-center px-2">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-sm sm:text-base text-brand-bege-light/90 leading-relaxed font-medium"
          >
            Artes prontas para sublimação, coleções exclusivas, materiais para divulgação e ideias para você vender mais no Dia dos Pais.
          </motion.p>

          {/* Call to Action Button inside the first fold */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="w-full"
          >
            <motion.button
              onClick={handleScrollToInclusions}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
              className="relative overflow-hidden w-full inline-flex items-center justify-center gap-3 rounded-2xl bg-brand-caramel py-4.5 px-6 text-base font-black tracking-wider text-white shadow-lg shadow-brand-caramel/30 hover:bg-[#a66a35] transition-all duration-300 cursor-pointer group"
            >
              {/* Shimmer sweep effect */}
              <motion.span 
                className="absolute inset-0 w-[150%] h-full bg-gradient-to-r from-transparent via-white/25 to-transparent -skew-x-12 pointer-events-none"
                initial={{ left: "-150%" }}
                animate={{ left: "150%" }}
                transition={{
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 2.2,
                  ease: "easeInOut",
                  repeatDelay: 1.5
                }}
              />
              
              <span className="relative z-10 flex items-center justify-center gap-3">
                VEJA O QUE ESTÁ INCLUSO
                <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1.5" />
              </span>
            </motion.button>
          </motion.div>

          {/* Tiny trust bullet points below the button */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex items-center justify-center gap-4 text-[10px] sm:text-xs font-bold uppercase tracking-widest text-brand-bege-light/60"
          >
            <div className="flex items-center gap-1">
              <Zap className="h-3.5 w-3.5 text-brand-caramel-light" />
              <span>Imediato</span>
            </div>
            <span className="h-1 w-1 rounded-full bg-brand-bege-light/30" />
            <div className="flex items-center gap-1">
              <Layers className="h-3.5 w-3.5 text-brand-caramel-light" />
              <span>Exclusivo</span>
            </div>
            <span className="h-1 w-1 rounded-full bg-brand-bege-light/30" />
            <div className="flex items-center gap-1">
              <ShieldCheck className="h-3.5 w-3.5 text-brand-caramel-light" />
              <span>Vitalício</span>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
