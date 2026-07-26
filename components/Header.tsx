"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, Phone, X } from "lucide-react";

interface HeaderProps {
  onBookClick: () => void;
}

const mobileNavId = "mobile-navigation";

export default function Header({ onBookClick }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-40 h-20 transition-all duration-300 border-b ${
          scrolled
            ? "bg-surface/95 backdrop-blur-md border-outline-variant shadow-sm"
            : "bg-transparent border-transparent"
        }`}
      >
        <div className="max-w-container-max mx-auto h-full px-margin-mobile md:px-margin-desktop flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 hover:opacity-90 transition-opacity">
            <span className="h-10 w-10 rounded-lg flex items-center justify-center text-on-primary font-headline font-bold text-xl">
              <Image
                src="/assets/logo.png"
                alt="JP Service logo"
                width={40}
                height={40}
                priority
                className="w-full h-full object-contain"
              />
            </span>
            <span className="font-headline font-bold text-on-surface text-xl">JP Service</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8 font-medium text-on-surface-variant" aria-label="Primary navigation">
            <Link href="/" className="hover:text-primary transition-colors text-sm">Home</Link>
            <a href="#services" className="hover:text-primary transition-colors text-sm">Services</a>
            <a href="#about" className="hover:text-primary transition-colors text-sm">About</a>
            <a href="#contact" className="hover:text-primary transition-colors text-sm">Contact</a>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <button
              type="button"
              onClick={onBookClick}
              className="text-xs font-semibold uppercase tracking-widest text-primary hover:text-blue-800 font-label border border-primary/20 hover:border-primary/50 px-5 py-2.5 rounded-lg transition-colors cursor-pointer"
            >
              Book Technician
            </button>
            <a
              href="tel:+919585289293"
              className="bg-primary text-on-primary px-6 py-2.5 rounded-full font-headline font-bold text-sm shadow-md hover:bg-blue-800 transition-all active:scale-95 flex items-center gap-2"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              CALL NOW
            </a>
          </div>

          <div className="flex items-center gap-3 md:hidden">
            <a
              href="tel:+919585289293"
              className="bg-primary text-on-primary p-2.5 rounded-full shadow-md hover:bg-blue-800 transition-all"
              aria-label="Call JP Service now"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => setIsOpen((open) => !open)}
              className="text-on-surface hover:text-primary transition-colors p-1"
              aria-label="Toggle navigation menu"
              aria-expanded={isOpen}
              aria-controls={mobileNavId}
            >
              {isOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {isOpen && (
        <button
          type="button"
          className="fixed inset-0 z-30 bg-[#0b1c30]/20 backdrop-blur-sm md:hidden cursor-default"
          onClick={closeMenu}
          aria-label="Close navigation menu"
        />
      )}

      <div
        id={mobileNavId}
        className={`fixed top-20 right-0 w-64 h-[calc(100vh-5rem)] z-[35] bg-surface border-l border-outline-variant p-6 transition-transform duration-300 md:hidden ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-hidden={!isOpen}
      >
        <div className="flex flex-col h-full justify-between">
          <nav className="flex flex-col gap-6 font-headline font-medium text-lg text-on-surface-variant" aria-label="Mobile navigation">
            <Link href="/" onClick={closeMenu} className="hover:text-primary transition-colors py-1">Home</Link>
            <a href="#services" onClick={closeMenu} className="hover:text-primary transition-colors py-1">Services</a>
            <a href="#about" onClick={closeMenu} className="hover:text-primary transition-colors py-1">About</a>
            <a href="#contact" onClick={closeMenu} className="hover:text-primary transition-colors py-1">Contact</a>
          </nav>

          <div className="space-y-4">
            <button
              type="button"
              onClick={() => {
                closeMenu();
                onBookClick();
              }}
              className="w-full bg-surface-container-low text-primary border border-outline-variant font-bold py-3.5 px-6 rounded-lg text-sm transition-colors text-center cursor-pointer block"
            >
              Book Technician
            </button>
            <a
              href="tel:+919585289293"
              className="w-full bg-primary text-on-primary font-bold py-3.5 px-6 rounded-lg text-sm shadow-md hover:bg-blue-800 transition-colors text-center flex items-center justify-center gap-2"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              CALL NOW
            </a>
          </div>
        </div>
      </div>
    </>
  );
}