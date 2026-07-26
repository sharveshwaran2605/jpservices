import React from "react";
import { MapPin, Star } from "lucide-react";

export default function ServiceAreas() {
  const areas = ["Gummidipoondi", "Periyapalayam","Bandikavanoor", "Redhills", "Uthukottai", "Thiruvallur"];

  const testimonials = [
    {
      initials: "RK",
      name: "Rajesh Kumar",
      text: "Fixed my LG washing machine the same day I called. Very professional, polite, and transparent about costs. Highly recommend!",
      rating: 5,
    },
    {
      initials: "PS",
      name: "Priya S.",
      text: "Excellent AC maintenance. The technicians were skilled, worked quickly, and left the place perfectly clean after they finished.",
      rating: 5,
    },
    {
      initials: "MA",
      name: "Manikandan",
      text: "They saved me 4k by fixing a control board that others wanted to replace entirely. Extremely honest and trustworthy service.",
      rating: 5,
    },
  ];

  return (
    <section className="py-24 bg-background px-margin-mobile md:px-margin-desktop">
      <div className="max-w-container-max mx-auto space-y-20">
        
        {/* Service Areas Section */}
        <div className="text-center space-y-6">
          <div className="space-y-3">
            <span className="font-label text-xs font-semibold text-primary uppercase tracking-widest block">
              Locally Available
            </span>
            <h2 className="font-headline text-3xl font-bold text-on-surface">
              Washing Machine Service in
            </h2>
            <p className="text-on-surface-variant text-sm max-w-md mx-auto">
              Book same-day doorstep washing machine repair near you with expert technicians for LG, Samsung, IFB, Whirlpool, Bosch and Haier models.
            </p>
          </div>

          <ul className="flex flex-wrap justify-center gap-3 pt-4 list-none p-0 m-0">
            {areas.map((area, index) => (
              <li
                key={index}
                className="inline-flex items-center gap-2 bg-surface px-5 py-2.5 rounded-full shadow-sm border border-outline-variant text-sm font-semibold text-primary"
              >
                <MapPin className="h-4.5 w-4.5 text-primary/70" />
                {area}
              </li>
            ))}
          </ul>
        </div>

        {/* Testimonials Deck */}
        <div className="space-y-12">
          <div className="text-center space-y-3">
            <span className="font-label text-xs font-semibold text-primary uppercase tracking-widest block">
              Client Feedback
            </span>
            <h2 className="font-headline text-3xl font-bold text-on-surface">
              What Our Customers Say
            </h2>
          </div>

          <div className="flex flex-row flex-nowrap overflow-x-auto overflow-y-hidden md:grid md:grid-cols-3 gap-8 pb-4 md:pb-0 scroll-smooth snap-x snap-mandatory [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden -mx-margin-mobile px-margin-mobile md:mx-0 md:px-0">
            {testimonials.map((test, index) => (
              <article
                key={index}
                className="bg-surface p-8 rounded-xl border border-outline-variant shadow-sm flex flex-col justify-between w-[280px] shrink-0 snap-align-start md:w-auto md:shrink md:snap-align-none"
              >
                <div className="space-y-6">
                  {/* Rating */}
                  <div className="flex text-amber-400" aria-label={`${test.rating} out of 5 stars`}>
                    {Array.from({ length: test.rating }).map((_, i) => (
                      <Star key={i} className="h-4.5 w-4.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  <p className="text-on-surface-variant text-sm leading-relaxed italic">
                    &quot;{test.text}&quot;
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-6 border-t border-outline-variant/60 mt-6">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center font-label font-bold text-primary text-xs">
                    {test.initials}
                  </div>
                  <span className="font-headline font-bold text-on-surface text-sm">
                    {test.name}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}



