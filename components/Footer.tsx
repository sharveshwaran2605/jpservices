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
      {/* Google Review Section Button */}
<div className="flex flex-col items-center justify-center my-12 px-4 text-center">
  <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-3">
    Loved our service?
  </h3>
  <p className="text-sm text-gray-600 dark:text-gray-300 max-w-md mb-6">
    Your feedback helps us grow! Please take a moment to drop us a review on Google.
  </p>
  
  <a
    href="https://share.google/GWWjXx6HaFS2Lxmty"
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center gap-3 bg-white text-gray-700 font-medium px-6 py-3 border border-gray-300 rounded-full shadow-sm hover:shadow-md hover:bg-gray-50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 group"
  >
    {/* Google Icon Vector Logo */}
    <svg 
      className="w-5 h-5 transition-transform group-hover:scale-110" 
      viewBox="0 0 24 24" 
      width="24" 
      height="24" 
      xmlns="http://w3.org"
    >
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
    </svg>
    <span>Write a Google Review</span>
  </a>
</div>
    </footer>
  );
}