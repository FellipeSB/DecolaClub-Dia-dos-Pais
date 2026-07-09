/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Calendar, ShieldAlert, HeartHandshake, Mail } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-navy-dark text-[#F7F3EE]/80 py-12 px-4 sm:px-6 lg:px-8 border-t border-brand-navy-medium/20">
      <div className="mx-auto max-w-7xl space-y-8">
        
        {/* Core row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-brand-navy-medium/20">
          {/* Brand/Logo column */}
          <div className="text-center md:text-left space-y-1">
            <h3 className="font-sans text-xl font-extrabold tracking-tight text-white flex items-center justify-center md:justify-start gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-brand-caramel" />
              Decola Club
            </h3>
            <p className="text-xs sm:text-sm text-brand-caramel-light font-semibold uppercase tracking-wider">
              Edição Especial Dia dos Pais 2026
            </p>
          </div>

          {/* Links column */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm font-semibold">
            {/* Placeholders for legal pages as requested */}
            <a
              href="#termos-de-uso"
              className="text-brand-caramel-light hover:text-white transition-colors duration-200"
              onClick={(e) => {
                e.preventDefault();
                alert("Página de Termos de Uso - Substitua com seu link correspondente.");
              }}
            >
              Termos de Uso
            </a>
            <span className="h-1 w-1 rounded-full bg-white/20" />
            <a
              href="#politica-de-privacidade"
              className="text-brand-caramel-light hover:text-white transition-colors duration-200"
              onClick={(e) => {
                e.preventDefault();
                alert("Página de Política de Privacidade - Substitua com seu link correspondente.");
              }}
            >
              Política de Privacidade
            </a>
            <span className="h-1 w-1 rounded-full bg-white/20" />
            <a
              href="#suporte"
              className="text-brand-caramel-light hover:text-white transition-colors duration-200"
              onClick={(e) => {
                e.preventDefault();
                alert("Página ou formulário de Suporte - Substitua com seu link ou e-mail correspondente.");
              }}
            >
              Suporte
            </a>
          </div>
        </div>

        {/* Legal copy row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium text-[#F7F3EE]/50 text-center sm:text-left">
          <div>
            <p>© {currentYear} Decola Club — Edição Especial Dia dos Pais {currentYear}. Todos os direitos reservados.</p>
          </div>
          <div className="flex items-center gap-1.5 justify-center sm:justify-start">
            <Mail className="h-3.5 w-3.5 text-brand-caramel" />
            <span>Contato: suporte@decolaclub.com</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
