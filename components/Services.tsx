import React from "react";
import { WashingMachine, Snowflake, Refrigerator, Wrench } from "lucide-react";

export default function Services() {
  const servicesList = [
    {
      icon: <WashingMachine className="h-10 w-10 text-primary" />,
      title: "Washing Machine Repair",
      description:
        "Doorstep repair for front load, top load and semi automatic washing machines. We fix not spinning, water leakage, drainage, noise, drum and electrical issues for all major brands.",
    },
    {
      icon: <Snowflake className="h-10 w-10 text-primary" />,
      title: "AC Service & Installation",
      description:
        "Expert split and window AC deep cleaning, gas charging, leak detection, coil repair, and precision installation services.",
    },
    {
      icon: <Refrigerator className="h-10 w-10 text-primary" />,
      title: "Refrigerator Repair",
      description:
        "Fast fixing for cooling failures, compressor replacements, thermostat issues, and gas leakage for single door, double door, and side-by-side models.",
    },
    {
      icon: <Wrench className="h-10 w-10 text-primary" />,
      title: "Washing Machine Spare Parts",
      description:
        "Certified spare parts for motors, pumps, belts, inlet valves, drain systems and control boards, with warranty-backed replacement service in Gummidipoondi and Thiruvallur.",
    },
  ];

  return (
    <section id="services" className="py-24 bg-background px-margin-mobile md:px-margin-desktop scroll-mt-20">
      <div className="max-w-container-max mx-auto space-y-16">
        {/* Section Header */}
        <div className="space-y-4">
          <span className="font-label text-xs font-semibold text-primary uppercase tracking-widest block">
            Our Expertise
          </span>
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-on-surface">
            Doorstep Washing Machine Repair & Appliance Services
          </h2>
          <div className="h-1.5 w-20 bg-primary rounded-full" />
        </div>

        {/* Services Grid */}
        <ul className="flex flex-row flex-nowrap overflow-x-auto overflow-y-hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-gutter list-none p-0 m-0 pb-4 md:pb-0 scroll-smooth snap-x snap-mandatory [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden -mx-margin-mobile px-margin-mobile md:mx-0 md:px-0">
          {servicesList.map((service, index) => (
            <li
              key={index}
              className="bg-surface p-8 rounded-xl border border-outline-variant shadow-sm hover:shadow-xl hover:border-primary transition-all duration-300 flex flex-col justify-between group w-[280px] shrink-0 snap-align-start md:w-auto md:shrink md:snap-align-none"
            >
              <article className="space-y-6 h-full">
                {/* Icon Container */}
                <div className="p-3 bg-primary/5 rounded-lg w-fit group-hover:bg-primary/10 transition-colors">
                  {service.icon}
                </div>

                <h3 className="font-headline text-xl font-bold text-on-surface">
                  {service.title}
                </h3>

                <p className="text-on-surface-variant text-sm leading-relaxed">
                  {service.description}
                </p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

