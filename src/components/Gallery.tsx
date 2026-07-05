"use client";

import { useState, useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface GalleryItem {
  id: number;
  category: "interior" | "terrace" | "food" | "events";
  title: string;
  image: string;
  spanClass: string; // Tailored heights for Pinterest style masonry
}

const galleryItems: GalleryItem[] = [
  {
    id: 1,
    category: "interior",
    title: "Cozy Dining Lounge",
    image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=800",
    spanClass: "mb-6 break-inside-avoid",
  },
  {
    id: 2,
    category: "food",
    title: "Sujuk & Cheese Flatbread",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=800",
    spanClass: "mb-6 break-inside-avoid",
  },
  {
    id: 3,
    category: "terrace",
    title: "Terrace Garden Table",
    image: "https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?auto=format&fit=crop&q=80&w=800",
    spanClass: "mb-6 break-inside-avoid",
  },
  {
    id: 4,
    category: "events",
    title: "Private Birthday Setup",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800",
    spanClass: "mb-6 break-inside-avoid",
  },
  {
    id: 5,
    category: "interior",
    title: "Elegant Main Hall",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800",
    spanClass: "mb-6 break-inside-avoid",
  },
  {
    id: 6,
    category: "food",
    title: "Pan-Seared Gourmet Lamb",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800",
    spanClass: "mb-6 break-inside-avoid",
  },
  {
    id: 7,
    category: "terrace",
    title: "Warm Terrace Lighting",
    image: "https://images.unsplash.com/photo-1485686531765-ba63b07845a7?auto=format&fit=crop&q=80&w=800",
    spanClass: "mb-6 break-inside-avoid",
  },
  {
    id: 8,
    category: "food",
    title: "Pouring Selected Wine",
    image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=800",
    spanClass: "mb-6 break-inside-avoid",
  },
  {
    id: 9,
    category: "events",
    title: "Corporate Meeting Banquet",
    image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&q=80&w=800",
    spanClass: "mb-6 break-inside-avoid",
  },
];

const filterCategories = ["all", "interior", "terrace", "food", "events"];

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState("all");
  const masonryRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const filteredItems = galleryItems.filter(
    (item) => activeFilter === "all" || item.category === activeFilter
  );

  // GSAP: Animate gallery items on filter change
  useGSAP(() => {
    if (!masonryRef.current) return;

    const cards = masonryRef.current.querySelectorAll(".gallery-card");
    gsap.fromTo(
      cards,
      { opacity: 0, scale: 0.85, y: 30 },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.05,
        ease: "power2.out",
      }
    );
  }, [activeFilter]);

  // GSAP: Initial load reveal for the whole section
  useGSAP(() => {
    if (!containerRef.current) return;

    const elements = containerRef.current.querySelectorAll(".gallery-reveal");
    gsap.fromTo(
      elements,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        stagger: 0.15,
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
    <section
      ref={containerRef}
      id="gallery"
      className="py-24 md:py-32 bg-warm-white border-b border-cream/30 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 gallery-reveal">
          <span className="text-olive text-xs md:text-sm font-semibold tracking-[0.3em] uppercase block mb-3">
            Visual Journey
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-charcoal font-bold mb-6">
            Restaurant Gallery
          </h2>
          <p className="font-sans text-charcoal/70 font-light leading-relaxed">
            Take a glimpse into the warm ambiance, beautiful terrace, exquisite dining dishes, and private gatherings at Masoor.
          </p>
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-16 gallery-reveal">
          {filterCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-5 py-2.5 rounded-full font-serif text-sm tracking-wider uppercase transition-all duration-300 border ${
                activeFilter === cat
                  ? "bg-walnut text-warm-white border-walnut shadow-md"
                  : "bg-transparent text-charcoal/80 border-cream/60 hover:border-walnut/40 hover:text-walnut"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Pinterest-style Masonry Columns Layout */}
        <div
          ref={masonryRef}
          className="columns-1 sm:columns-2 lg:columns-3 gap-6 w-full min-h-[500px]"
        >
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className={`gallery-card relative overflow-hidden rounded-2xl group shadow-lg cursor-pointer bg-charcoal ${item.spanClass}`}
            >
              {/* Dynamic Overlay */}
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 z-10 transition-colors duration-500" />
              
              {/* Image */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover rounded-2xl transform scale-100 group-hover:scale-105 transition-transform duration-[1500ms] ease-out"
              />

              {/* Text Hover Content */}
              <div className="absolute bottom-0 left-0 w-full p-6 z-20 flex flex-col justify-end transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                <span className="text-[10px] font-sans font-semibold tracking-widest text-cream uppercase mb-1 opacity-0 group-hover:opacity-80 transition-opacity duration-500">
                  {item.category}
                </span>
                <h3 className="font-serif text-xl md:text-2xl text-warm-white font-bold tracking-wide opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  {item.title}
                </h3>
              </div>

              {/* Thin Border Outline Hover Effect */}
              <div className="absolute inset-3 border border-warm-white/0 group-hover:border-warm-white/20 rounded-xl transition-all duration-500 z-10 pointer-events-none" />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
