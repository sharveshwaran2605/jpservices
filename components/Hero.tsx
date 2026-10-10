"use client";

import React from "react";
import Image from "next/image";
import { BadgeCheck, CheckCircle } from "lucide-react";

interface HeroProps {
  onBookClick: () => void;
}

export default function Hero({ onBookClick }: HeroProps) {
  return (
    <section className="relative min-h-[90vh] flex flex-col justify-between pt-20 overflow-hidden bg-[#0b1c30]">
      {/* Background Image with Overlay */}
      <figure className="absolute inset-0 z-0" aria-hidden="true">
        <Image
          src="/home-bg.webp"
          alt=""
          fill
          priority
          sizes="(max-width: 768px) 100vw, 100vw"
          className="object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b1c30] via-transparent to-transparent opacity-80" />
      </figure>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-20 flex-1 flex flex-col justify-center text-white">
        <div className="max-w-3xl space-y-6">
          {/* Tag */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/20 border border-primary/30 text-white backdrop-blur-sm">
            <BadgeCheck className="h-4 w-4 text-success-custom fill-success-custom/25" />
            <span className="text-[10px] md:text-xs font-bold tracking-widest uppercase font-label">
              Same-Day Doorstep Washing Machine Service
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl md:text-6xl font-bold leading-tight font-headline text-white tracking-tight drop-shadow-sm">
            Washing Machine Service Center in Gummidipoondi, Thiruvallur &amp; Redhills
          </h1>

          {/* Description */}
          <p className="text-base md:text-lg text-white/80 leading-relaxed max-w-2xl">
            Fast, affordable washing machine repair in Gummidipoondi, Periyapalayam, Uthukottai, Thiruvallur and Redhills. Expert technicians for LG, Samsung, IFB, Whirlpool, Bosch, Haier, front load, top load and semi automatic models.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button
              onClick={onBookClick}
              className="bg-primary text-on-primary px-8 py-4 rounded-lg font-bold text-base hover:bg-blue-800 shadow-lg hover:shadow-primary/20 transition-all text-center cursor-pointer active:scale-98"
            >
              Book Washing Machine Repair
            </button>
            <a
              href="https://wa.me/919585289293"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 backdrop-blur-md border border-white/20 px-8 py-4 rounded-lg font-bold text-base text-center hover:bg-white/20 transition-all flex items-center justify-center gap-2"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>

      {/* Trust Ribbon / Service Ribbon */}
      <div className="relative z-10 w-full bg-surface-container-low/95 backdrop-blur-sm border-t border-outline-variant py-4 px-margin-mobile md:px-margin-desktop">
        <ul className="max-w-container-max mx-auto flex flex-wrap justify-between items-center gap-4 text-xs md:text-sm font-semibold text-on-surface list-none p-0 m-0">
          <li className="flex items-center gap-2">
            <CheckCircle className="h-4.5 w-4.5 text-success-custom fill-success-custom/10" />
            <span>Licensed &amp; Insured</span>
          </li>
          <li className="h-4 w-px bg-outline-variant hidden md:block" aria-hidden="true" />
          <li className="flex items-center gap-2">
            <CheckCircle className="h-4.5 w-4.5 text-success-custom fill-success-custom/10" />
            <span>Same Day Service</span>
          </li>
          <li className="h-4 w-px bg-outline-variant hidden md:block" aria-hidden="true" />
          <li className="flex items-center gap-2">
            <CheckCircle className="h-4.5 w-4.5 text-success-custom fill-success-custom/10" />
            <span>5-Star Rated Service</span>
          </li>
        </ul>
      </div>
    </section>
    
  );
}


