"use client";

import { useState, useEffect, useRef } from "react";
import { Menu as MenuIcon, X } from "lucide-react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const navbarRef = useRef<HTMLElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const mobileLinksRef = useRef<HTMLDivElement>(null);

  // Monitor scroll for styling navbar
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // GSAP: Entry animation for Navbar
  useGSAP(() => {
    gsap.fromTo(
      navbarRef.current,
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, ease: "power4.out", delay: 0.2 }
    );
  }, { scope: navbarRef });

  // GSAP: Mobile menu open/close animation
  useGSAP(() => {
    if (isOpen) {
      // Open
      gsap.to(mobileMenuRef.current, {
        x: 0,
        duration: 0.6,
        ease: "power3.out",
      });
      // Stagger items
      if (mobileLinksRef.current) {
        const links = mobileLinksRef.current.children;
        gsap.fromTo(
          links,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: "power2.out", delay: 0.2 }
        );
      }
    } else {
      // Close
      gsap.to(mobileMenuRef.current, {
        x: "100%",
        duration: 0.5,
        ease: "power3.in",
      });
    }
  }, [isOpen]);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Menu", href: "#menu" },
    { label: "Gallery", href: "#gallery" },
    { label: "Reservations", href: "#reservations" },
    { label: "Contact", href: "#contact" },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    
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
    <>
      <header
        ref={navbarRef}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-warm-white/95 backdrop-blur-md border-b border-cream/50 shadow-md py-4"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, "#home")}
            className="flex flex-col items-start group"
          >
            <span className="font-serif text-2xl md:text-3xl font-bold tracking-wider text-charcoal group-hover:text-walnut transition-colors duration-300">
              MASOOR
            </span>
            <span className="text-[10px] uppercase tracking-[0.25em] text-walnut font-medium -mt-1 group-hover:text-olive transition-colors duration-300">
              Restaurant
            </span>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center space-x-8 font-sans text-sm tracking-widest uppercase">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="relative text-charcoal/80 hover:text-walnut transition-colors duration-300 font-medium py-2 group"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-walnut transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
            
            {/* Reservation CTA Button */}
            <a
              href="#reservations"
              onClick={(e) => handleLinkClick(e, "#reservations")}
              className="bg-walnut text-warm-white hover:bg-olive transition-all duration-500 px-6 py-2.5 rounded-full font-serif text-sm tracking-wider hover:shadow-lg transform hover:-translate-y-0.5"
            >
              Reserve a Table
            </a>
          </nav>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setIsOpen(true)}
            className="md:hidden text-charcoal hover:text-walnut transition-colors duration-300 p-1"
            aria-label="Open Menu"
          >
            <MenuIcon size={28} />
          </button>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <div
        ref={mobileMenuRef}
        className="fixed inset-0 z-50 bg-warm-white flex flex-col justify-between p-8 transform translate-x-full border-l border-cream shadow-2xl md:hidden"
      >
        <div>
          {/* Mobile Menu Header */}
          <div className="flex justify-between items-center">
            <div className="flex flex-col">
              <span className="font-serif text-2xl font-bold tracking-wider text-charcoal">
                MASOOR
              </span>
              <span className="text-[10px] uppercase tracking-[0.25em] text-walnut font-medium -mt-1">
                Restaurant
              </span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-charcoal hover:text-walnut transition-colors duration-300 p-1"
              aria-label="Close Menu"
            >
              <X size={28} />
            </button>
          </div>

          {/* Mobile Links */}
          <nav
            ref={mobileLinksRef}
            className="flex flex-col space-y-6 font-serif text-2xl tracking-wider text-charcoal mt-16"
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="hover:text-walnut transition-colors duration-300 font-medium"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Mobile Menu Footer Details */}
        <div className="border-t border-cream/50 pt-8 flex flex-col space-y-4 font-sans text-xs tracking-wider text-charcoal/70">
          <p>📍 Pavstos Buzand 3/1, Yerevan, Armenia</p>
          <p>📞 +374 95 820810</p>
          <a
            href="#reservations"
            onClick={(e) => handleLinkClick(e, "#reservations")}
            className="w-full text-center bg-walnut text-warm-white py-3 rounded-full font-serif text-sm tracking-widest hover:bg-olive transition-colors duration-300"
          >
            Book A Table
          </a>
        </div>
      </div>
    </>
  );
}
