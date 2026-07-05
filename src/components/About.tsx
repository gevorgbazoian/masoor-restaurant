"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageContainerRef = useRef<HTMLDivElement>(null);
  const textContainerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Reveal image from left with a scale effect
    gsap.fromTo(
      imageContainerRef.current,
      { clipPath: "inset(0% 100% 0% 0%)", scale: 1.1, opacity: 0 },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        scale: 1,
        opacity: 1,
        duration: 1.5,
        ease: "power4.inOut",
        scrollTrigger: {
          trigger: imageContainerRef.current,
          start: "top 80%",
          toggleActions: "play none none none"
        }
      }
    );

    // Stagger text lines reveal
    if (textContainerRef.current) {
      const items = textContainerRef.current.querySelectorAll(".reveal-item");
      gsap.fromTo(
        items,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: textContainerRef.current,
            start: "top 75%",
            toggleActions: "play none none none"
          }
        }
      );
    }
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-24 md:py-32 bg-warm-white overflow-hidden border-b border-cream/30"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        {/* Left Column: Premium Image with Overlay Deco */}
        <div className="relative w-full aspect-[4/5] md:aspect-[4/3] lg:aspect-[4/5] max-h-[650px] group">
          {/* Decorative Backframe */}
          <div className="absolute -top-4 -left-4 w-full h-full border border-walnut/30 rounded-2xl -z-10 translate-x-2 translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-700" />
          
          <div
            ref={imageContainerRef}
            className="w-full h-full overflow-hidden rounded-2xl shadow-2xl relative"
          >
            {/* Dark glass reflection on hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/20 to-transparent opacity-60 pointer-events-none z-10" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&q=80&w=1000"
              alt="Masoor Restaurant Dining Room"
              className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-[2000ms] ease-out"
            />
          </div>
          
          {/* Badge Overlay */}
          <div className="absolute bottom-6 -right-4 bg-walnut text-warm-white p-6 rounded-xl shadow-xl flex flex-col items-center justify-center border border-cream/20 z-20">
            <span className="font-serif text-3xl font-bold tracking-wider">EST.</span>
            <span className="font-sans text-lg font-bold tracking-[0.2em] text-cream">2024</span>
          </div>
        </div>

        {/* Right Column: Narrative Content */}
        <div ref={textContainerRef} className="flex flex-col space-y-8">
          <div className="reveal-item">
            <span className="text-olive text-xs md:text-sm font-semibold tracking-[0.3em] uppercase block mb-3">
              Armenian Hospitality & European Taste
            </span>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-charcoal font-bold leading-tight">
              Located in the Heart of Yerevan
            </h2>
          </div>

          <div className="reveal-item h-[2px] w-20 bg-walnut" />

          <div className="reveal-item flex flex-col space-y-6">
            <p className="font-sans text-lg text-charcoal/80 leading-relaxed font-light">
              Masoor Restaurant offers Armenian hospitality together with European culinary traditions. Located in the center of Yerevan, just steps away from Republic Square, we pride ourselves on delivering an exceptional dining experience.
            </p>
            <p className="font-sans text-base text-charcoal/70 leading-relaxed font-light">
              Whether it&apos;s a sunlit breakfast to start your morning, a warm family dinner, or a critical business meeting, Masoor creates the perfect atmosphere. We combine time-honored ingredients with contemporary techniques, resulting in flavors that are both familiar and excitingly modern.
            </p>
          </div>

          {/* Key Restaurant Statistics Grid */}
          <div className="reveal-item grid grid-cols-3 gap-6 pt-6 border-t border-cream/50">
            <div className="flex flex-col">
              <span className="font-serif text-3xl md:text-4xl font-bold text-walnut">120+</span>
              <span className="font-sans text-xs uppercase tracking-wider text-charcoal/60 mt-1">Curated Wines</span>
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-3xl md:text-4xl font-bold text-walnut">30+</span>
              <span className="font-sans text-xs uppercase tracking-wider text-charcoal/60 mt-1">Gourmet Dishes</span>
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-3xl md:text-4xl font-bold text-walnut">15k+</span>
              <span className="font-sans text-xs uppercase tracking-wider text-charcoal/60 mt-1">Happy Guests</span>
            </div>
          </div>

          {/* Elegant Button CTA */}
          <div className="reveal-item pt-4">
            <a
              href="#menu"
              onClick={(e) => {
                e.preventDefault();
                const target = document.querySelector("#menu");
                if (target) {
                  const lenis = (window as any).lenis;
                  if (lenis) lenis.scrollTo(target, { offset: -80 });
                  else target.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className="inline-flex items-center space-x-2 text-walnut hover:text-olive font-serif text-lg tracking-widest transition-colors duration-300 group"
            >
              <span>Explore Our Menu</span>
              <span className="transform translate-x-0 group-hover:translate-x-2 transition-transform duration-300">
                &rarr;
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
