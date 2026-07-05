"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MapPin, Sprout, Wine, Users } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const features = [
  {
    icon: <MapPin className="w-8 h-8 text-walnut group-hover:text-warm-white transition-colors duration-300" />,
    title: "Heart of Yerevan",
    description: "Located at Pavstos Buzand 3/1, just steps away from Republic Square. Perfect access for locals and travelers alike.",
  },
  {
    icon: <Sprout className="w-8 h-8 text-walnut group-hover:text-warm-white transition-colors duration-300" />,
    title: "Fresh Ingredients",
    description: "Sourced daily from local organic farms in Armenia. Only the highest-quality meat, dairy, and wild mountain herbs.",
  },
  {
    icon: <Wine className="w-8 h-8 text-walnut group-hover:text-warm-white transition-colors duration-300" />,
    title: "Premium Drinks",
    description: "A extensive collection of premium historical Armenian wines, local spirits, craft cocktails, and fresh herbal lemonades.",
  },
  {
    icon: <Users className="w-8 h-8 text-walnut group-hover:text-warm-white transition-colors duration-300" />,
    title: "Perfect for Families",
    description: "A warm, elegant, and cozy environment designed to accommodate families and gather friends comfortably.",
  },
];

export default function WhyChooseUs() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!containerRef.current) return;

    const cards = containerRef.current.querySelectorAll(".feature-card");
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
        duration: 1,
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
      className="py-24 md:py-32 bg-cream/35 border-b border-cream/55 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="section-header text-center max-w-2xl mx-auto mb-20">
          <span className="text-olive text-xs md:text-sm font-semibold tracking-[0.3em] uppercase block mb-3">
            Our Standards
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-charcoal font-bold mb-6">
            Why Choose Masoor
          </h2>
          <p className="font-sans text-charcoal/70 font-light leading-relaxed">
            We strive to create an exceptional experience for every guest, combining Armenian hospitality, premium tastes, and a warm atmosphere.
          </p>
        </div>

        {/* 4 Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((item) => (
            <div
              key={item.title}
              className="feature-card group bg-warm-white p-8 rounded-2xl border border-cream/50 shadow-md hover:shadow-xl hover:-translate-y-1.5 transition-all duration-[400ms] flex flex-col items-start space-y-5"
            >
              {/* Icon Container */}
              <div className="w-14 h-14 rounded-full bg-cream/65 flex items-center justify-center border border-cream group-hover:bg-walnut transition-colors duration-500">
                {item.icon}
              </div>

              {/* Title */}
              <h3 className="font-serif text-2xl text-charcoal font-bold tracking-wide">
                {item.title}
              </h3>

              {/* Description */}
              <p className="font-sans text-sm text-charcoal/70 font-light leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
