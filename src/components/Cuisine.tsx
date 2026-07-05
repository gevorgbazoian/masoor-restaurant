"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { UtensilsCrossed, Salad, Wine } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const cuisineCards = [
  {
    icon: <UtensilsCrossed className="w-8 h-8 text-cream group-hover:text-warm-white transition-colors duration-300" />,
    badge: "🥩 Traditional",
    title: "Armenian Cuisine",
    description: "Deeply rooted in history. Savor our signature khorovats, slow-cooked stews, fresh lavash, and traditional herbal seasonings passed down through generations.",
    image: "https://images.unsplash.com/photo-1608897013039-887f21d8c804?auto=format&fit=crop&q=80&w=800",
  },
  {
    icon: <Salad className="w-8 h-8 text-cream group-hover:text-warm-white transition-colors duration-300" />,
    badge: "🥗 Refined",
    title: "European Cuisine",
    description: "Continental culinary excellence. From classic French techniques to Mediterranean freshness, crafted with artistic presentation and high-quality local produce.",
    image: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&q=80&w=800",
  },
  {
    icon: <Wine className="w-8 h-8 text-cream group-hover:text-warm-white transition-colors duration-300" />,
    badge: "🍷 Selected",
    title: "Wine & Cocktails",
    description: "An exceptional pairing journey. A vast collection of premium Armenian historic vintage wines alongside classic cocktails and custom house mixes.",
    image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=800",
  },
];

export default function Cuisine() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!containerRef.current) return;

    const cards = containerRef.current.querySelectorAll(".cuisine-card");
    gsap.fromTo(
      cards,
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.2,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      }
    );
  }, { scope: containerRef });

  return (
    <section className="py-24 md:py-32 bg-cream/35 border-b border-cream/55 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-walnut text-xs md:text-sm font-semibold tracking-[0.3em] uppercase block mb-3">
            Our Culinary Focus
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-charcoal font-bold mb-6">
            A Harmony of Flavors
          </h2>
          <p className="font-sans text-charcoal/70 font-light leading-relaxed">
            We bridge the gap between two rich culinary worlds, celebrating Armenian heritage and European sophistication in every plate.
          </p>
        </div>

        {/* 3 Cards Grid */}
        <div
          ref={containerRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12"
        >
          {cuisineCards.map((card, idx) => (
            <div
              key={card.title}
              className="cuisine-card group relative h-[500px] rounded-2xl overflow-hidden shadow-xl bg-charcoal cursor-pointer flex flex-col justify-end p-8 border border-cream/20 transform hover:-translate-y-2 transition-all duration-500 hover:shadow-2xl"
            >
              {/* Zooming background image */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={card.image}
                alt={card.title}
                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-85 group-hover:scale-110 transition-all duration-[1500ms] ease-out filter saturate-50 group-hover:saturate-100"
              />
              
              {/* Gradient Dark Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-10" />

              {/* Decorative hover border line */}
              <div className="absolute inset-4 border border-warm-white/0 group-hover:border-warm-white/20 rounded-xl transition-all duration-500 z-20 pointer-events-none" />

              {/* Card Content */}
              <div className="relative z-20 flex flex-col space-y-4">
                
                {/* Icon Circle */}
                <div className="w-14 h-14 rounded-full bg-walnut/80 backdrop-blur-sm flex items-center justify-center border border-cream/30 group-hover:bg-olive transition-colors duration-500">
                  {card.icon}
                </div>

                {/* Badge */}
                <div className="self-start text-[11px] font-sans font-semibold tracking-wider text-cream uppercase bg-charcoal/60 px-3 py-1 rounded-full border border-cream/20">
                  {card.badge}
                </div>

                {/* Title */}
                <h3 className="font-serif text-2xl lg:text-3xl text-warm-white font-bold tracking-wide">
                  {card.title}
                </h3>

                {/* Description */}
                <p className="font-sans text-xs lg:text-sm text-cream/80 font-light leading-relaxed opacity-0 max-h-0 group-hover:opacity-100 group-hover:max-h-[150px] transition-all duration-700 ease-in-out overflow-hidden">
                  {card.description}
                </p>

                {/* "Explore" mini action */}
                <span className="font-serif text-xs tracking-widest text-cream uppercase pt-2 flex items-center group-hover:text-warm-white">
                  Learn More <span className="ml-1 group-hover:translate-x-1 transition-transform duration-300">&rarr;</span>
                </span>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
