"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Clock, Globe, MapPin, Phone, Share2, CheckCircle2 } from "lucide-react";

export default function Footer() {
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const showToast = (message: string) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setToastMessage(message);
    timeoutRef.current = setTimeout(() => {
      setToastMessage(null);
      timeoutRef.current = null;
    }, 3000);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const fallbackCopyText = (text: string) => {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    textArea.style.top = "0";
    textArea.style.left = "0";
    textArea.style.position = "fixed";
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    try {
      const successful = document.execCommand("copy");
      if (successful) {
        showToast("Website link copied! You can now share it on social media.");
      } else {
        showToast("Failed to copy link. Please copy it manually.");
      }
    } catch {
      showToast("Failed to copy link. Please copy it manually.");
    }
    document.body.removeChild(textArea);
  };

  const handleShareWebsite = async () => {
    const shareData = {
      title: typeof document !== "undefined" ? document.title : "JP Service",
      text: "Check out JP Service",
      url: typeof window !== "undefined" ? window.location.href : "https://jpservice.in",
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        return;
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(shareData.url);
        showToast("Website link copied! You can now share it on social media.");
        return;
      }

      fallbackCopyText(shareData.url);
    } catch (error: unknown) {
      if (error instanceof Error && error.name === "AbortError") {
        return;
      }
      showToast("Could not share. Please copy the URL manually.");
    }
  };
  return (
    <footer id="contact" className="bg-on-surface text-white py-20 px-margin-mobile md:px-margin-desktop border-t border-[#213145]">
      <div className="max-w-container-max mx-auto grid grid-cols-1 md:grid-cols-3 gap-16">
        <section className="space-y-6" aria-labelledby="footer-brand-heading">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg flex items-center justify-center overflow-hidden bg-white/10 p-0.5">
              <Image
                src="/assets/logo.png"
                alt="JP Service logo"
                width={40}
                height={40}
                loading="lazy"
                className="w-full h-full object-contain"
              />
            </div>
            <h2 id="footer-brand-heading" className="font-headline font-bold text-white text-xl">
              JP Service
            </h2>
          </div>
          <p className="text-white/70 text-sm leading-relaxed max-w-xs">
            Professional doorstep appliance repair service committed to technical excellence and customer trust since 2014.
          </p>
          <div className="flex gap-4" aria-label="Social links">
            <Link
              href="/"
              className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors text-white hover:text-white"
              aria-label="Visit JP Service website"
            >
              <Globe className="h-4 w-4" aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={handleShareWebsite}
              className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors text-white hover:text-white focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 cursor-pointer"
              aria-label="Share JP Service website"
              title="Share this website"
            >
              <Share2 className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </section>

        <section className="space-y-6" aria-labelledby="footer-business-heading">
          <h3 id="footer-business-heading" className="font-label font-bold uppercase tracking-widest text-xs text-white">
            Business Details
          </h3>
          <ul className="space-y-4 text-sm text-white/85">
            <li className="flex items-start gap-3">
              <Phone className="h-5 w-5 text-white shrink-0" aria-hidden="true" />
              <a href="tel:+919585289293" className="hover:text-white transition-colors">
                +91 95852 89293
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="h-5 w-5 text-white shrink-0" aria-hidden="true" />
              <span className="leading-relaxed">
                Janapachathiam Kotroad, Periyapalayam Road, Thiruvallur District, Tamil Nadu - 601102
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Clock className="h-5 w-5 text-white shrink-0" aria-hidden="true" />
              <span>
                Mon - Sat: 9:00 AM - 8:00 PM
                <br />
                Sun: Emergency Calls Only
              </span>
            </li>
          </ul>
        </section>

        <section className="space-y-6" aria-labelledby="footer-links-heading">
          <h3 id="footer-links-heading" className="font-label font-bold uppercase tracking-widest text-xs text-white">
            Quick Links
          </h3>
          <ul className="space-y-3 text-sm text-white/75">
            <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
            <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
            <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
            <li><a href="tel:+919585289293" className="hover:text-white transition-colors">Contact Support</a></li>
          </ul>
        </section>
      </div>

      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-white text-[#0b1c30] border border-[#c4c5d5] px-4 py-3 rounded-lg shadow-xl flex items-center gap-3 animate-in fade-in slide-in-from-bottom-4 duration-300">
          <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
          <span className="text-sm font-semibold">{toastMessage}</span>
        </div>
      )}
    </footer>
  );
}