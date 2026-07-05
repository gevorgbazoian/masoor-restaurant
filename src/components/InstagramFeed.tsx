"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Heart, MessageCircle } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const instaPhotos = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=500",
    likes: "245",
    comments: "34",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=500",
    likes: "312",
    comments: "42",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=500",
    likes: "189",
    comments: "28",
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?auto=format&fit=crop&q=80&w=500",
    likes: "402",
    comments: "56",
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=500",
    likes: "278",
    comments: "31",
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&q=80&w=500",
    likes: "356",
    comments: "49",
  },
];

export default function InstagramFeed() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!containerRef.current) return;

    const header = containerRef.current.querySelector(".section-header");
    const gridItems = containerRef.current.querySelectorAll(".insta-item");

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
      gridItems,
      { opacity: 0, scale: 0.9, y: 20 },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 1,
        stagger: 0.1,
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
      className="py-24 md:py-32 bg-cream/20 border-b border-cream/35 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="section-header text-center max-w-2xl mx-auto mb-16">
          <span className="text-olive text-xs md:text-sm font-semibold tracking-[0.3em] uppercase block mb-3">
            Social Media
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-charcoal font-bold mb-6">
            Follow Us On Instagram
          </h2>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 text-walnut hover:text-olive font-sans text-sm tracking-wider uppercase transition-colors duration-300"
          >
            <svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              stroke="currentColor"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
            <span>@masoor_restaurant</span>
          </a>
        </div>

        {/* 6 Photo Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {instaPhotos.map((photo) => (
            <a
              key={photo.id}
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="insta-item group relative aspect-square overflow-hidden rounded-2xl shadow-md bg-charcoal"
            >
              {/* Image */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photo.image}
                alt={`Masoor Restaurant Instagram photo ${photo.id}`}
                className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-[1000ms] ease-out"
              />

              {/* Hover Dark Overlay & Stats */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 flex flex-col items-center justify-center space-y-3">
                <svg
                  viewBox="0 0 24 24"
                  width="32"
                  height="32"
                  stroke="currentColor"
                  strokeWidth="2"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-warm-white"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
                
                {/* Stats */}
                <div className="flex items-center space-x-4 text-warm-white text-xs font-sans">
                  <div className="flex items-center space-x-1">
                    <Heart size={14} className="fill-warm-white" />
                    <span>{photo.likes}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <MessageCircle size={14} className="fill-warm-white" />
                    <span>{photo.comments}</span>
                  </div>
                </div>
              </div>

              {/* Decorative Corner Line Outline */}
              <div className="absolute inset-2 border border-warm-white/0 group-hover:border-warm-white/20 rounded-xl transition-all duration-300 z-10 pointer-events-none" />
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}
