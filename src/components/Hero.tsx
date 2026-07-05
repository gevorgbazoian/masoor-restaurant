"use client";

import { useRef, useState, useEffect } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown } from "lucide-react";

// Register ScrollTrigger plugin
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const slides = [
  {
    image: "https://images.unsplash.com/photo-1627913508182-411a7a2fa30f?auto=format&fit=crop&q=80&w=1920",
    alt: "Republic Square, Yerevan",
    title: "Taste the Heart of Yerevan",
    description: "Located in the heart of Yerevan, just steps away from Republic Square."
  },
  {
    image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=1920",
    alt: "Masoor Entrance and Warm Interior",
    title: "Where Armenian Tradition Meets European Taste",
    description: "A refined space where premium hospitality meets modern culinary arts."
  },
  {
    image: "https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?auto=format&fit=crop&q=80&w=1920",
    alt: "Cozy Outdoor Terrace",
    title: "Cozy Terrace Dining",
    description: "Unwind on our open-air terrace with lush green plants and warm lighting."
  },
  {
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=1920",
    alt: "Exquisite Armenian & European Dishes",
    title: "Artisanal Cuisine & Fine Wine",
    description: "Indulge in carefully crafted dishes served alongside local and international wines."
  },
  {
    image: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&q=80&w=1920",
    alt: "Families and Friends Gathering",
    title: "A Family & Friendly Gathering Place",
    description: "Creating warm moments and lasting memories for you and your loved ones."
  }
];

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const slidesRef = useRef<HTMLDivElement[]>([]);
  const contentRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  
  const [currentSlide, setCurrentSlide] = useState(0);

  // Background slideshow timing loop
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000); // Change slide every 6 seconds

    return () => clearInterval(timer);
  }, []);

  // Slide Transitions using GSAP
  useGSAP(() => {
    // Fade out all slides, scale them down slightly, and reset z-index
    slidesRef.current.forEach((slide, idx) => {
      if (idx === currentSlide) {
        // Active Slide: Bring to front, fade in, and start Ken Burns zoom
        gsap.to(slide, {
          opacity: 1,
          zIndex: 10,
          duration: 1.5,
          ease: "power2.out"
        });
        
        // Ken Burns zoom effect
        gsap.fromTo(
          slide.querySelector("img"),
          { scale: 1.05 },
          { scale: 1.15, duration: 6, ease: "linear" }
        );
      } else {
        // Inactive Slides: Fade out, push to back
        gsap.to(slide, {
          opacity: 0,
          zIndex: 1,
          duration: 1.5,
          ease: "power2.out"
        });
      }
    });

    // Content fade & lift animation on slide change
    if (contentRef.current) {
      gsap.fromTo(
        contentRef.current.children,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1, stagger: 0.2, ease: "power3.out" }
      );
    }

    // Reset and animate the progress bar
    if (progressBarRef.current) {
      gsap.fromTo(
        progressBarRef.current,
        { width: "0%" },
        { width: "100%", duration: 6, ease: "linear" }
      );
    }
  }, [currentSlide]);

  // Parallax scroll effect on the Hero section
  useGSAP(() => {
    if (!containerRef.current) return;

    gsap.to(containerRef.current, {
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
      y: 150, // Slight push down for parallax effect
      opacity: 0.3,
      ease: "none",
    });
  }, { scope: containerRef });

  const handleCTA = (e: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    e.preventDefault();
    const targetElement = document.querySelector(target);
    if (targetElement) {
      const lenis = (window as any).lenis;
      if (lenis) {
        lenis.scrollTo(targetElement, { offset: -80 });
      } else {
        targetElement.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <section
      ref={containerRef}
      id="home"
      className="relative h-screen w-full overflow-hidden bg-charcoal"
    >
      {/* Slides Background Container */}
      <div className="absolute inset-0 w-full h-full">
        {slides.map((slide, idx) => (
          <div
            key={slide.image}
            ref={(el) => {
              if (el) slidesRef.current[idx] = el;
            }}
            className="absolute inset-0 w-full h-full opacity-0 pointer-events-none"
            style={{ zIndex: 1 }}
          >
            {/* Dark overlay for text contrast */}
            <div className="absolute inset-0 bg-black/45 z-10" />
            {/* Slide Image */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={slide.image}
              alt={slide.alt}
              className="w-full h-full object-cover transform scale-105"
            />
          </div>
        ))}
      </div>

      {/* Hero Text Content (Centered Overlay) */}
      <div className="absolute inset-0 z-20 flex flex-col justify-center items-center text-center px-6 md:px-12">
        <div ref={contentRef} className="max-w-4xl flex flex-col items-center">
          <span className="text-cream text-xs md:text-sm tracking-[0.4em] uppercase mb-4 md:mb-6 font-sans font-semibold">
            Armenian & European Cuisine
          </span>
          <h1 className="font-serif text-5xl md:text-8xl text-warm-white font-bold tracking-wide mb-6 leading-tight drop-shadow-md">
            {slides[currentSlide].title}
          </h1>
          <p className="text-cream/90 font-sans text-base md:text-xl font-light tracking-wide max-w-2xl mb-8 md:mb-12 leading-relaxed drop-shadow-sm">
            {slides[currentSlide].description}
          </p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
            <a
              href="#reservations"
              onClick={(e) => handleCTA(e, "#reservations")}
              className="bg-walnut hover:bg-olive text-warm-white font-serif text-base tracking-widest px-8 py-3.5 rounded-full hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1"
            >
              Reserve a Table
            </a>
            <a
              href="#menu"
              onClick={(e) => handleCTA(e, "#menu")}
              className="border border-warm-white hover:bg-warm-white hover:text-charcoal text-warm-white font-serif text-base tracking-widest px-8 py-3.5 rounded-full transition-all duration-500 transform hover:-translate-y-1"
            >
              Explore Menu
            </a>
          </div>
        </div>
      </div>

      {/* Progress Bar Indicator at bottom */}
      <div className="absolute bottom-0 left-0 w-full h-[3px] bg-charcoal/30 z-30">
        <div
          ref={progressBarRef}
          className="h-full bg-cream"
          style={{ width: "0%" }}
        />
      </div>

      {/* Slide Navigation Dots (indicators) */}
      <div className="absolute right-6 md:right-12 top-1/2 -translate-y-1/2 z-30 hidden md:flex flex-col space-y-3">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`w-2.5 h-2.5 rounded-full border border-cream/50 transition-all duration-500 ${
              idx === currentSlide ? "bg-cream scale-125 border-cream" : "bg-transparent hover:bg-cream/20"
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>

      {/* Down Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center animate-bounce">
        <a
          href="#about"
          onClick={(e) => handleCTA(e, "#about")}
          className="text-cream hover:text-warm-white transition-colors duration-300"
          aria-label="Scroll Down"
        >
          <ArrowDown size={24} />
        </a>
      </div>
    </section>
  );
}
