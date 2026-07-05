"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const eventsList = [
  {
    title: "Birthday Parties",
    description: "Celebrate your birthday with a customized menu, fine wine, and custom table setups inside our cozy salon or open terrace.",
    image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&q=80&w=600",
  },
  {
    title: "Business Meetings",
    description: "Host private business lunches or formal corporate dinners. We provide a quiet, professional atmosphere and fast service.",
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=600",
  },
  {
    title: "Private Events",
    description: "Elegant settings for custom social gatherings, wine tastings, anniversary banquets, and customized catering services.",
    image: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&q=80&w=600",
  },
  {
    title: "Family Celebrations",
    description: "The perfect venue to gather all generations. Cozy tables, warm lighting, and a family-friendly environment.",
    image: "https://images.unsplash.com/photo-1543807535-eceef0bc6599?auto=format&fit=crop&q=80&w=600",
  },
];

export default function Events() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!containerRef.current) return;

    const cards = containerRef.current.querySelectorAll(".event-card");
    const header = containerRef.current.querySelector(".section-header");

    if (header) {
      gsap.fromTo(
        header,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: header,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );
    }

    gsap.fromTo(
      cards,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.2,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      }
    );
  }, { scope: containerRef });

  return (
    <section
      ref={containerRef}
      className="py-24 md:py-32 bg-warm-white border-b border-cream/30 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="section-header text-center max-w-2xl mx-auto mb-20">
          <span className="text-olive text-xs md:text-sm font-semibold tracking-[0.3em] uppercase block mb-3">
            Host at Masoor
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-charcoal font-bold mb-6">
            Private Events & Gatherings
          </h2>
          <p className="font-sans text-charcoal/70 font-light leading-relaxed">
            Create unforgettable memories. We host custom celebrations, business meetings, and warm family dinners in a refined setting.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {eventsList.map((item) => (
            <div
              key={item.title}
              className="event-card group bg-warm-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-[400ms] flex flex-col border border-cream/30 cursor-pointer"
            >
              {/* Image Header with Hover Scale */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-charcoal">
                <div className="absolute inset-0 bg-charcoal/10 group-hover:bg-charcoal/30 transition-colors duration-500 z-10" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-1000 ease-out"
                />
              </div>

              {/* Text Body */}
              <div className="p-6 flex flex-col flex-grow justify-between space-y-4">
                <div>
                  <h3 className="font-serif text-xl text-charcoal font-bold group-hover:text-walnut transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="font-sans text-xs lg:text-sm text-charcoal/75 font-light leading-relaxed mt-2">
                    {item.description}
                  </p>
                </div>

                <div className="pt-2 text-xs font-serif tracking-widest text-walnut uppercase group-hover:text-olive transition-colors duration-300">
                  Book Event &rarr;
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
