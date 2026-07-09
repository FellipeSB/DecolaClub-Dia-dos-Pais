/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Award, Gift, Sparkles, Image as ImageIcon, Layout, Package, Coffee, Heart } from "lucide-react";
import { COLLECTIONS_LIST } from "../constants";
import PlaceholderImage from "./PlaceholderImage";

const IconMap = {
  award: <Award className="h-5 w-5 text-brand-caramel" />,
  gift: <Gift className="h-5 w-5 text-brand-caramel" />,
  sparkles: <Sparkles className="h-5 w-5 text-brand-caramel" />,
  image: <ImageIcon className="h-5 w-5 text-brand-caramel" />,
  layout: <Layout className="h-5 w-5 text-brand-caramel" />,
  package: <Package className="h-5 w-5 text-brand-caramel" />,
  mug: <Coffee className="h-5 w-5 text-brand-caramel" />,
  heart: <Heart className="h-5 w-5 text-brand-caramel" />
};

export default function CarouselSection() {
  // Duplicating the list to guarantee a seamless, infinite loop marquee
  const extendedList = [...COLLECTIONS_LIST, ...COLLECTIONS_LIST];

  return (
    <section className="bg-[#F7F3EE] py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      
      {/* Decorative accent */}
      <div className="absolute top-10 left-1/3 h-48 w-48 rounded-full bg-brand-navy-light/30 blur-2xl" />

      <div className="mx-auto max-w-7xl relative z-10 text-center space-y-12">
        
        {/* Section Header */}
        <div className="space-y-3 max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-brand-caramel">
            <Gift className="h-4 w-4" />
            VISUALIZE AS ARTES
          </span>
          <h2 className="font-sans text-3xl sm:text-4xl font-extrabold tracking-tight text-brand-navy-dark">
            Veja como estão as coleções
          </h2>
          <p className="font-sans text-sm sm:text-base text-brand-text-dark/70">
            Prévia de algumas artes e materiais que você recebe ao entrar no Decola Club.
          </p>
        </div>

        {/* Continuous Marquee Carousel Container */}
        <div className="relative w-full overflow-hidden py-4 select-none">
          {/* Subtle fade filters at the edges for premium aesthetic */}
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 z-10 w-16 bg-gradient-to-r from-[#F7F3EE] to-transparent sm:w-32" />
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 z-10 w-16 bg-gradient-to-l from-[#F7F3EE] to-transparent sm:w-32" />

          {/* Scrolling tape */}
          <div className="flex w-[200%] md:w-[150%] lg:w-[120%] xl:w-max">
            <div className="animate-marquee flex gap-6 pr-6">
              {extendedList.map((item, index) => {
                const icon = IconMap[item.iconName as keyof typeof IconMap] || <Gift className="h-5 w-5" />;
                return (
                  <div
                    key={`${item.id}-${index}`}
                    className="w-[200px] sm:w-[240px] md:w-[280px] flex-shrink-0 relative group"
                  >
                    {/* The 3:4 aspect ratio wrapper card */}
                    <PlaceholderImage
                      src={item.placeholderPath}
                      alt={item.title}
                      aspectRatioClass="aspect-[3/4]"
                      label={item.title}
                      icon={icon}
                      bgGradientClass="from-brand-navy-medium/5 to-brand-caramel/10"
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Static text below the carousel */}
        <div className="pt-4">
          <p className="font-sans text-lg sm:text-xl font-extrabold text-brand-caramel tracking-wide uppercase inline-flex items-center gap-3">
            <span className="h-px w-8 bg-brand-caramel/30" />
            E muito mais!
            <span className="h-px w-8 bg-brand-caramel/30" />
          </p>
        </div>

      </div>
    </section>
  );
}
