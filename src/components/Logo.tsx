/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";

interface LogoProps {
  className?: string;
  light?: boolean;
}

export default function Logo({ className = "", light = true }: LogoProps) {
  const [srcIndex, setSrcIndex] = useState(0);
  const paths = ["/images/Logo.png", "/images/logo.png", "/logo.png"];

  const handleImgError = () => {
    setSrcIndex((prev) => prev + 1);
  };

  if (srcIndex < paths.length) {
    return (
      <img
        src={paths[srcIndex]}
        alt="Decola Club"
        onError={handleImgError}
        className={`h-12 md:h-16 w-auto object-contain ${className}`}
        referrerPolicy="no-referrer"
      />
    );
  }

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Icon: Circle with a mug inside */}
      <div className={`relative flex h-12 w-12 items-center justify-center rounded-full border-[3px] ${
        light ? "border-white text-white" : "border-brand-navy-dark text-brand-navy-dark"
      }`}>
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-6 w-6"
        >
          {/* Stylized mug with handle */}
          <path d="M5 4h11v11a4 4 0 01-4 4H9a4 4 0 01-4-4V4zm11 3h2.5a2.5 2.5 0 010 5H16V7z" />
        </svg>
      </div>

      {/* Text logo portion */}
      <div className="flex items-baseline font-sans">
        {/* "DECOLA" in tall, bold, compressed uppercase letters */}
        <span className={`text-4xl md:text-5xl font-black tracking-tight leading-none uppercase ${
          light ? "text-white" : "text-brand-navy-dark"
        }`} style={{ fontFamily: '"Plus Jakarta Sans", sans-serif', fontWeight: 900 }}>
          DECOLA
        </span>
        {/* "CLUB" in thin, elegant, wider letters */}
        <span className={`text-2xl md:text-3xl font-light tracking-wide leading-none uppercase ml-2 ${
          light ? "text-white/90" : "text-brand-navy-medium"
        }`} style={{ fontFamily: '"Plus Jakarta Sans", sans-serif', fontWeight: 300 }}>
          CLUB
        </span>
      </div>
    </div>
  );
}
