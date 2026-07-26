import About from "@/components/About";
import BookingShell from "@/components/BookingShell";
import Footer from "@/components/Footer";
import ServiceAreas from "@/components/ServiceAreas";
import Services from "@/components/Services";

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col bg-background font-body">
      <BookingShell />
      <main className="flex-1">
        <Services />
        <About />
        <ServiceAreas />
      </main>
      <Footer />
    </div>
  );
}