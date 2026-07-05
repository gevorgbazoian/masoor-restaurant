"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const recommendations = [
  {
    tag: "Signature Dish",
    name: "Pan-Seared Sevan Trout Fillet",
    description: "Sourced fresh daily from Lake Sevan. Pan-seared with wild mountain thyme, organic cherry tomatoes, garlic confit, and local cold-press olive oil, served over a bed of baby asparagus.",
    price: "$24.00",
    image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&q=80&w=1000",
    alt: "Sevan Trout Fillet signature dish",
  },
  {
    tag: "Chef's Masterpiece",
    name: "12-Hour Slow Braised Lamb Shank",
    description: "Tender premium lamb shank slow-braised for 12 hours in rich pomegranate juice and vintage Armenian red wine. Served with velvety parsnip purée and fire-roasted root vegetables.",
    price: "$28.00",
    image: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&q=80&w=1000",
    alt: "Braised Lamb Shank signature dish",
  },
];

export default function ChefRecommendations() {
  const containerRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<HTMLDivElement[]>([]);
  const imgRefs = useRef<HTMLImageElement[]>([]);

  useGSAP(() => {
    rowRefs.current.forEach((row, idx) => {
      if (!row) return;

      const img = imgRefs.current[idx];
      const text = row.querySelector(".recommendation-text");

      // Parallax scroll zoom for images
      if (img) {
        gsap.fromTo(
          img,
          { scale: 1.0 },
          {
            scale: 1.15,
            ease: "none",
            scrollTrigger: {
              trigger: row,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      // Text fade and slide up
      if (text) {
        gsap.fromTo(
          text.children,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            stagger: 0.15,
            ease: "power2.out",
            scrollTrigger: {
              trigger: text,
              start: "top 75%",
              toggleActions: "play none none none",
            },
          }
        );
      }
    });
  }, { scope: containerRef });

  return (
    <section
      ref={containerRef}
      className="py-24 md:py-32 bg-cream/20 border-b border-cream/35 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-24">
          <span className="text-walnut text-xs md:text-sm font-semibold tracking-[0.3em] uppercase block mb-3">
            Culinary Artistry
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-charcoal font-bold mb-6">
            Chef&apos;s Recommendations
          </h2>
          <p className="font-sans text-charcoal/70 font-light leading-relaxed">
            Exquisite signature selections crafted by our head chef to elevate your dining journey at Masoor.
          </p>
        </div>

        {/* Alternating Recommendations Layout */}
        <div className="space-y-24 md:space-y-36">
          {recommendations.map((item, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div
                key={item.name}
                ref={(el) => {
                  if (el) rowRefs.current[idx] = el;
                }}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center`}
              >
                {/* Image Column */}
                <div
                  className={`relative lg:col-span-6 w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl ${
                    isEven ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="absolute inset-0 bg-charcoal/10 z-10 pointer-events-none" />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    ref={(el) => {
                      if (el) imgRefs.current[idx] = el;
                    }}
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-full object-cover transition-transform duration-[2000ms] ease-out"
                  />
                  
                  {/* Floating Price Tag */}
                  <div className="absolute top-6 left-6 bg-walnut/90 backdrop-blur-md text-warm-white py-2 px-5 rounded-full font-serif text-lg font-bold shadow-lg border border-cream/20 z-20">
                    {item.price}
                  </div>
                </div>

                {/* Text Column */}
                <div
                  className={`recommendation-text lg:col-span-6 flex flex-col space-y-6 ${
                    isEven ? "lg:order-2" : "lg:order-1 lg:items-end lg:text-right"
                  }`}
                >
                  <span className="text-olive text-xs font-semibold tracking-[0.25em] uppercase bg-olive/10 px-4 py-1.5 rounded-full self-start">
                    {item.tag}
                  </span>
                  
                  <h3 className="font-serif text-3xl md:text-4xl text-charcoal font-bold tracking-wide leading-tight">
                    {item.name}
                  </h3>
                  
                  <p className="font-sans text-base text-charcoal/80 leading-relaxed font-light">
                    {item.description}
                  </p>
                  
                  <div className={`pt-4 ${isEven ? "self-start" : "self-end"}`}>
                    <a
                      href="#reservations"
                      onClick={(e) => {
                        e.preventDefault();
                        const target = document.querySelector("#reservations");
                        if (target) {
                          const lenis = (window as any).lenis;
                          if (lenis) lenis.scrollTo(target, { offset: -80 });
                          else target.scrollIntoView({ behavior: "smooth" });
                        }
                      }}
                      className="bg-walnut hover:bg-olive text-warm-white font-serif text-sm tracking-widest px-6 py-3 rounded-full hover:shadow-lg transition-all duration-300"
                    >
                      Order signature dish
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
