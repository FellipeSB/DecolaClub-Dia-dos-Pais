/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Image, Edit, FileCode } from "lucide-react";

interface PlaceholderImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectRatioClass?: string; // e.g. "aspect-[3/4]"
  label: string;
  icon?: React.ReactNode;
  bgGradientClass?: string;
}

export default function PlaceholderImage({
  src,
  alt,
  className = "",
  aspectRatioClass = "aspect-[3/4]",
  label,
  icon,
  bgGradientClass = "from-brand-navy-medium/10 to-brand-caramel/10"
}: PlaceholderImageProps) {
  const [hasError, setHasError] = useState(false);

  // Since the user has not uploaded files yet, they won't exist in /public/images/
  // The state starts on loading and if it fails or doesn't resolve, we show our premium vector design.
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-brand-navy-medium/10 bg-white transition-all duration-300 hover:shadow-lg ${aspectRatioClass} ${className}`}
    >
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
          loading="lazy"
          decoding="async"
        />
      ) : (
        <div className={`absolute inset-0 flex flex-col justify-between bg-radial ${bgGradientClass} p-6`}>
          {/* Tag top */}
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-navy-dark/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-brand-bege-light shadow-sm">
              <FileCode className="h-3 w-3 text-brand-caramel-light" />
              Placeholder
            </span>
            <div className="rounded-full bg-white/85 p-2 text-brand-navy-dark shadow-sm">
              {icon || <Image className="h-5 w-5 text-brand-navy-medium" />}
            </div>
          </div>

          {/* Core content */}
          <div className="my-auto space-y-2 text-center">
            <p className="font-mono text-xs font-semibold tracking-wide text-brand-navy-medium/80">
              {src}
            </p>
            <h4 className="font-sans text-base font-bold tracking-tight text-brand-navy-dark">
              {label}
            </h4>
          </div>

          {/* Edit tooltip bottom */}
          <div className="group/edit border-t border-brand-navy-medium/10 pt-4 text-center">
            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-brand-caramel hover:text-brand-caramel-light transition-colors cursor-help">
              <Edit className="h-3.5 w-3.5 animate-pulse" />
              Substitua por imagem real na pasta public/images/
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
