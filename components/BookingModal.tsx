"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, Calendar, CheckCircle, Phone, Settings2, User, X } from "lucide-react";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const initialFormData = {
  name: "",
  phone: "",
  serviceType: "washing_machine",
  preferredDate: "",
  notes: "",
};

const formatDate = (dateStr: string) => {
  if (!dateStr) return "";
  const parts = dateStr.split("-");
  if (parts.length !== 3) return dateStr;
  const year = parts[0];
  const monthIdx = parseInt(parts[1], 10) - 1;
  const day = parseInt(parts[2], 10);
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];
  if (monthIdx < 0 || monthIdx > 11 || Number.isNaN(day)) return dateStr;
  return `${day} ${months[monthIdx]} ${year}`;
};

const formatCurrentDateTime = () => {
  const date = new Date();
  const year = date.getFullYear();
  const monthIdx = date.getMonth();
  const day = date.getDate();
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];
  let hours = date.getHours();
  const minutes = date.getMinutes();
  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;
  const minutesStr = minutes < 10 ? `0${minutes}` : `${minutes}`;
  return `${day} ${months[monthIdx]} ${year}, ${hours}:${minutesStr} ${ampm}`;
};

const getServiceLabel = (value: string) => {
  switch (value) {
    case "washing_machine":
      return "Washing Machine Repair";
    case "ac_service":
      return "AC Service & Installation";
    case "refrigerator":
      return "Refrigerator Repair";
    default:
      return "General Appliance Service";
  }
};

export default function BookingModal({ isOpen, onClose }: BookingModalProps) {
  const [formData, setFormData] = useState(initialFormData);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const handleClose = useCallback(() => {
    setIsSubmitted(false);
    setErrorMessage("");
    setFormData(initialFormData);
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      dialogRef.current?.focus();
    }, 0);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        handleClose();
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      );

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [handleClose, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setErrorMessage("");

    if (!formData.name.trim() || !formData.phone.trim()) {
      setErrorMessage("Please fill in your name and phone number.");
      return;
    }

    const serviceLabel = getServiceLabel(formData.serviceType);
    const formattedDate = formatDate(formData.preferredDate);
    const formattedNotes = formData.notes.trim() || "None";
    const submittedAt = formatCurrentDateTime();

    const message = `JP Service - New Technician Booking\n\nCustomer Details\n\nName:\n${formData.name}\n\nPhone:\n${formData.phone}\n\nService:\n${serviceLabel}\n\nPreferred Date:\n${formattedDate}\n\nProblem Description:\n${formattedNotes}\n\nBooking Submitted:\n${submittedAt}\n\nThank you.`;

    const adminWhatsApp = "919585289293";
    const whatsappUrl = `https://wa.me/${adminWhatsApp}?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setIsSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button
        type="button"
        className="absolute inset-0 bg-[#0b1c30]/40 backdrop-blur-md transition-opacity duration-300 cursor-default"
        onClick={handleClose}
        aria-label="Close booking dialog"
      />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={isSubmitted ? "booking-success-title" : "booking-title"}
        aria-describedby={isSubmitted ? "booking-success-description" : "booking-description"}
        tabIndex={-1}
        className="relative w-full max-w-lg overflow-hidden rounded-xl border border-outline-variant bg-surface p-6 shadow-2xl transition-all duration-300 md:p-8 z-10 animate-in fade-in zoom-in-95"
      >
        <button
          type="button"
          onClick={handleClose}
          className="absolute top-4 right-4 text-on-surface-variant hover:text-primary transition-colors p-1.5 rounded-full hover:bg-surface-container-low"
          aria-label="Close booking dialog"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {!isSubmitted ? (
          <form onSubmit={handleSubmit} className="space-y-6" noValidate>
            <div>
              <span className="font-label text-xs font-semibold text-primary uppercase tracking-widest block mb-1">
                Schedule Service
              </span>
              <h2 id="booking-title" className="font-headline text-2xl font-bold text-on-surface">
                Book a Repair Service
              </h2>
              <p id="booking-description" className="text-on-surface-variant text-sm mt-1">
                Fill in the details below and we will contact you within 1 hour.
              </p>
            </div>

            <p className="sr-only" aria-live="polite">
              {errorMessage}
            </p>
            {errorMessage && (
              <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-700" role="alert">
                {errorMessage}
              </p>
            )}

            <div className="space-y-4">
              <div>
                <label htmlFor="booking-name" className="block text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-1.5">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-3.5 h-4 w-4 text-on-surface-variant/70" aria-hidden="true" />
                  <input
                    id="booking-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={(event) => setFormData({ ...formData, name: event.target.value })}
                    className="w-full bg-surface border border-outline-variant rounded-lg py-2.5 pl-10 pr-4 text-on-surface text-sm focus:border-primary focus:ring-2 focus:ring-primary outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="booking-phone" className="block text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-1.5">
                  Phone Number
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3.5 h-4 w-4 text-on-surface-variant/70" aria-hidden="true" />
                  <input
                    id="booking-phone"
                    name="phone"
                    type="tel"
                    required
                    inputMode="numeric"
                    autoComplete="tel"
                    placeholder="Enter 10-digit mobile number"
                    pattern="[0-9]{10}"
                    title="Please enter a valid 10-digit phone number"
                    value={formData.phone}
                    onChange={(event) => setFormData({ ...formData, phone: event.target.value })}
                    className="w-full bg-surface border border-outline-variant rounded-lg py-2.5 pl-10 pr-4 text-on-surface text-sm focus:border-primary focus:ring-2 focus:ring-primary outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="booking-service" className="block text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-1.5">
                  Service Required
                </label>
                <div className="relative">
                  <Settings2 className="absolute left-3 top-3.5 h-4 w-4 text-on-surface-variant/70" aria-hidden="true" />
                  <select
                    id="booking-service"
                    name="serviceType"
                    value={formData.serviceType}
                    onChange={(event) => setFormData({ ...formData, serviceType: event.target.value })}
                    className="w-full bg-surface border border-outline-variant rounded-lg py-2.5 pl-10 pr-4 text-on-surface text-sm focus:border-primary focus:ring-2 focus:ring-primary outline-none transition-all appearance-none cursor-pointer"
                  >
                    <option value="washing_machine">Washing Machine Repair</option>
                    <option value="ac_service">AC Service & Installation</option>
                    <option value="refrigerator">Refrigerator Repair</option>
                    <option value="other">Other Appliance Repair</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="booking-date" className="block text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-1.5">
                  Preferred Date
                </label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-3.5 h-4 w-4 text-on-surface-variant/70" aria-hidden="true" />
                  <input
                    id="booking-date"
                    name="preferredDate"
                    type="date"
                    required
                    min={new Date().toISOString().split("T")[0]}
                    value={formData.preferredDate}
                    onChange={(event) => setFormData({ ...formData, preferredDate: event.target.value })}
                    className="w-full bg-surface border border-outline-variant rounded-lg py-2.5 pl-10 pr-4 text-on-surface text-sm focus:border-primary focus:ring-2 focus:ring-primary outline-none transition-all cursor-pointer"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="booking-notes" className="block text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-1.5">
                  Issue Description (Optional)
                </label>
                <textarea
                  id="booking-notes"
                  name="notes"
                  rows={3}
                  placeholder="Tell us about the issue, such as washing machine not spinning or AC not cooling"
                  value={formData.notes}
                  onChange={(event) => setFormData({ ...formData, notes: event.target.value })}
                  className="w-full bg-surface border border-outline-variant rounded-lg py-2.5 px-4 text-on-surface text-sm focus:border-primary focus:ring-2 focus:ring-primary outline-none transition-all resize-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-primary text-on-primary font-bold py-3.5 px-6 rounded-lg text-sm shadow-md hover:bg-blue-800 transition-all active:scale-98 flex items-center justify-center gap-2 cursor-pointer"
            >
              Confirm Booking
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        ) : (
          <div className="flex flex-col items-center text-center py-6 space-y-5 animate-in fade-in zoom-in-95">
            <div className="h-16 w-16 bg-success-custom/10 rounded-full flex items-center justify-center text-success-custom" aria-hidden="true">
              <CheckCircle className="h-10 w-10 text-success-custom" />
            </div>

            <div>
              <span className="font-label text-xs font-semibold text-success-custom uppercase tracking-widest block mb-1">
                Booking Confirmed
              </span>
              <h2 id="booking-success-title" className="font-headline text-2xl font-bold text-on-surface">
                Thank You, {formData.name}!
              </h2>
              <p id="booking-success-description" className="text-on-surface-variant text-sm mt-2 max-w-sm">
                Your repair booking for <strong>{getServiceLabel(formData.serviceType)}</strong> has been registered successfully.
              </p>
            </div>

            <div className="w-full bg-surface-container-low rounded-xl p-4 border border-outline-variant text-left text-xs space-y-2">
              <div className="flex justify-between gap-4">
                <span className="text-on-surface-variant">Scheduled Date:</span>
                <span className="font-bold text-on-surface">{formData.preferredDate}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-on-surface-variant">Contact Phone:</span>
                <span className="font-bold text-on-surface">{formData.phone}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-on-surface-variant">Service:</span>
                <span className="font-bold text-on-surface">{getServiceLabel(formData.serviceType)}</span>
              </div>
            </div>

            <p className="text-xs text-on-surface-variant">
              A service coordinator will call you shortly at <span className="font-semibold">{formData.phone}</span> to finalize the time slot.
            </p>

            <button
              type="button"
              onClick={handleClose}
              className="bg-primary text-on-primary font-bold py-3 px-8 rounded-lg text-sm hover:bg-blue-800 transition-colors cursor-pointer w-full"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
}