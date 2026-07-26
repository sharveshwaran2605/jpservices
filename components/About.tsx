import React from "react";
import { Zap, BadgeCheck, Wrench } from "lucide-react";

export default function About() {
  const points = [
    {
      icon: <Zap className="h-5 w-5 text-primary" />,
      title: "Same-Day Service",
      description: "We understand urgency. Most repairs are resolved within hours of booking.",
    },
    {
      icon: <BadgeCheck className="h-5 w-5 text-primary" />,
      title: "Genuine Spares",
      description: "We only use original manufacturer parts with a 6-month warranty backup.",
    },
    {
      icon: <Wrench className="h-5 w-5 text-primary" />,
      title: "Expert Technicians",
      description: "Multi-brand certified experts with deep technical training and background checks.",
    },
  ];

  return (
    <section id="about" className="py-24 bg-surface px-margin-mobile md:px-margin-desktop scroll-mt-20">
      <div className="max-w-container-max mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Column: Why Choose Us */}
        <div className="space-y-8">
          <div className="space-y-4">
            <span className="font-label text-xs font-semibold text-primary uppercase tracking-widest block">
              Trusted Excellence
            </span>
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-on-surface">
              Why Choose JP Service?
            </h2>
            <p className="text-on-surface-variant text-base leading-relaxed">
              With over 12 years of experience, JP Service Center is the benchmark for reliability in home appliance maintenance. We combine technical precision with transparent pricing.
            </p>
          </div>

          <ul className="space-y-6 list-none p-0 m-0">
            {points.map((point, index) => (
              <li key={index} className="flex items-start gap-4">
                <div className="bg-primary/5 p-2 rounded-full flex items-center justify-center shrink-0">
                  {point.icon}
                </div>
                <article>
                  <h3 className="font-headline font-bold text-on-surface text-base">
                    {point.title}
                  </h3>
                  <p className="text-on-surface-variant text-sm mt-1 leading-relaxed">
                    {point.description}
                  </p>
                </article>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Column: Brand Story Card */}
        <aside className="bg-primary p-8 md:p-12 rounded-2xl text-on-primary shadow-2xl relative overflow-hidden">
          {/* Subtle Decorative Circle */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full translate-x-16 -translate-y-16 pointer-events-none" />
          
          <div className="space-y-6 relative z-10">
            <span className="font-label text-xs font-bold text-white uppercase tracking-widest opacity-90 block">
              Our Journey
            </span>
            
            <h3 className="font-headline text-2xl md:text-3xl font-bold">
              Our Brand Story
            </h3>
            
            <p className="text-white/90 leading-relaxed text-sm md:text-base">
              Founded with a mission to bring professional-grade appliance repair to every doorstep in Thiruvallur, JP Service has grown from a small local workshop into a trusted household name for thousands of families. Our focus remains simple: Quality service, honest pricing, and total customer satisfaction.
            </p>
            
            <div className="h-px bg-white/10 my-8" />
            
            <div className="flex items-center gap-8">
              <div>
                <div className="text-3xl md:text-4xl font-bold font-headline">12+</div>
                <div className="text-[10px] md:text-xs font-semibold uppercase tracking-widest opacity-75 font-label mt-1">
                  Years Experience
                </div>
              </div>
              
              <div className="w-px h-10 bg-white/20" />
              
              <div>
                <div className="text-3xl md:text-4xl font-bold font-headline">5k+</div>
                <div className="text-[10px] md:text-xs font-semibold uppercase tracking-widest opacity-75 font-label mt-1">
                  Happy Clients
                </div>
              </div>
            </div>
          </div>
        </aside>

      </div>
    </section>
  );
}
