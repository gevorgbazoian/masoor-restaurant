"use client";

import { Phone, Calendar, Navigation } from "lucide-react";

export default function MobileStickyCTA() {
  const handleReserveClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const targetElement = document.querySelector("#reservations");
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
    <div className="fixed bottom-6 left-0 w-full z-40 px-6 md:hidden">
      {/* Floating Glassmorphic Container */}
      <div className="max-w-md mx-auto bg-warm-white/80 backdrop-blur-lg border border-cream shadow-2xl rounded-full flex justify-between items-center p-2.5">
        
        {/* Call Button */}
        <a
          href="tel:+37495820810"
          className="flex-1 flex flex-col items-center justify-center py-2 text-charcoal hover:text-walnut transition-colors duration-200"
        >
          <Phone size={20} className="mb-1 text-walnut" />
          <span className="font-sans text-[10px] uppercase font-bold tracking-wider">Call</span>
        </a>

        {/* Vertical Divider */}
        <div className="w-[1px] h-8 bg-cream" />

        {/* Reserve Button (Center, slightly larger/highlighted) */}
        <a
          href="#reservations"
          onClick={handleReserveClick}
          className="flex-1 flex flex-col items-center justify-center py-2 text-charcoal hover:text-walnut transition-colors duration-200"
        >
          <Calendar size={20} className="mb-1 text-walnut" />
          <span className="font-sans text-[10px] uppercase font-bold tracking-wider">Reserve</span>
        </a>

        {/* Vertical Divider */}
        <div className="w-[1px] h-8 bg-cream" />

        {/* Directions Button */}
        <a
          href="https://www.google.com/maps/dir/?api=1&destination=40.1783,44.5126"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex flex-col items-center justify-center py-2 text-charcoal hover:text-walnut transition-colors duration-200"
        >
          <Navigation size={20} className="mb-1 text-walnut" />
          <span className="font-sans text-[10px] uppercase font-bold tracking-wider">Directions</span>
        </a>

      </div>
    </div>
  );
}
