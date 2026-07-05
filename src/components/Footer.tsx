"use client";

import { Send } from "lucide-react";

export default function Footer() {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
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
    <footer className="bg-charcoal text-warm-white py-16 md:py-20 border-t border-cream/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
        
        {/* Column 1: Brand details */}
        <div className="flex flex-col space-y-6">
          <div className="flex flex-col">
            <span className="font-serif text-3xl font-bold tracking-wider text-warm-white">
              MASOOR
            </span>
            <span className="text-[10px] uppercase tracking-[0.25em] text-cream font-medium -mt-1">
              Restaurant
            </span>
          </div>
          <p className="font-sans text-sm text-cream/70 font-light leading-relaxed">
            Where Armenian tradition meets European taste. Enjoy fine dining in the historic heart of Yerevan.
          </p>
          {/* Social Links */}
          <div className="flex items-center space-x-4">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-warm-white/5 hover:bg-cream hover:text-charcoal flex items-center justify-center transition-all duration-300 border border-warm-white/10"
              aria-label="Instagram"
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
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-warm-white/5 hover:bg-cream hover:text-charcoal flex items-center justify-center transition-all duration-300 border border-warm-white/10"
              aria-label="Facebook"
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
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
              </svg>
            </a>
          </div>
        </div>

        {/* Column 2: Navigation Links */}
        <div className="flex flex-col space-y-4">
          <h4 className="font-serif text-lg font-bold text-cream tracking-wider">Quick Links</h4>
          <nav className="flex flex-col space-y-2.5 font-sans text-sm text-cream/70 font-light">
            <a href="#home" onClick={(e) => handleLinkClick(e, "#home")} className="hover:text-cream transition-colors duration-200">
              Home
            </a>
            <a href="#about" onClick={(e) => handleLinkClick(e, "#about")} className="hover:text-cream transition-colors duration-200">
              About Us
            </a>
            <a href="#menu" onClick={(e) => handleLinkClick(e, "#menu")} className="hover:text-cream transition-colors duration-200">
              Our Menu
            </a>
            <a href="#gallery" onClick={(e) => handleLinkClick(e, "#gallery")} className="hover:text-cream transition-colors duration-200">
              Gallery
            </a>
            <a href="#reservations" onClick={(e) => handleLinkClick(e, "#reservations")} className="hover:text-cream transition-colors duration-200">
              Book a Table
            </a>
            <a href="#contact" onClick={(e) => handleLinkClick(e, "#contact")} className="hover:text-cream transition-colors duration-200">
              Contact
            </a>
          </nav>
        </div>

        {/* Column 3: Working Hours */}
        <div className="flex flex-col space-y-4">
          <h4 className="font-serif text-lg font-bold text-cream tracking-wider">Opening Hours</h4>
          <div className="font-sans text-sm text-cream/70 font-light space-y-2">
            <p>Monday - Sunday</p>
            <p className="text-cream font-medium">09:00 AM - 11:00 PM</p>
            <div className="pt-4 border-t border-warm-white/10 text-xs">
              <p>Breakfast served until 12:00 PM</p>
              <p>Kitchen closes at 10:30 PM</p>
            </div>
          </div>
        </div>

        {/* Column 4: Newsletter */}
        <div className="flex flex-col space-y-4">
          <h4 className="font-serif text-lg font-bold text-cream tracking-wider">Newsletter</h4>
          <p className="font-sans text-sm text-cream/70 font-light leading-relaxed">
            Subscribe to receive details on special menu highlights, events, and wine tastings.
          </p>
          
          {/* Email input bar */}
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex items-center bg-warm-white/5 border border-warm-white/10 rounded-xl overflow-hidden px-3 py-2 focus-within:border-cream/40 transition-colors duration-300"
          >
            <input
              type="email"
              required
              placeholder="Your email address"
              className="w-full bg-transparent text-warm-white placeholder-cream/40 text-sm focus:outline-none px-2 font-sans"
            />
            <button
              type="submit"
              className="bg-cream hover:bg-warm-white text-charcoal p-2 rounded-lg transition-colors duration-300 shrink-0"
              aria-label="Subscribe"
            >
              <Send size={14} />
            </button>
          </form>
        </div>

      </div>

      {/* Copyright Bar */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-16 pt-8 border-t border-warm-white/5 flex flex-col sm:flex-row justify-between items-center text-xs text-cream/50 font-sans space-y-4 sm:space-y-0">
        <p>&copy; {new Date().getFullYear()} Masoor Restaurant. All rights reserved.</p>
        <div className="flex space-x-6">
          <a href="#" className="hover:text-cream transition-colors duration-200">Privacy Policy</a>
          <a href="#" className="hover:text-cream transition-colors duration-200">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
