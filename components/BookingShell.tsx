"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Header from "@/components/Header";
import Hero from "@/components/Hero";

const BookingModal = dynamic(() => import("@/components/BookingModal"), {
  ssr: false,
  loading: () => null,
});

export default function BookingShell() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <Header onBookClick={() => setIsModalOpen(true)} />
      <Hero onBookClick={() => setIsModalOpen(true)} />
      <BookingModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}