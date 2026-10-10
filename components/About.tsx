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
    </section>
  );
}
