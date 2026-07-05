"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Contact() {
  const containerRef = useRef<HTMLDivElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Left side info slide in
    if (infoRef.current) {
      gsap.fromTo(
        infoRef.current.children,
        { x: -50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: infoRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );
    }

    // Right side map slide in
    if (mapRef.current) {
      gsap.fromTo(
        mapRef.current,
        { x: 50, opacity: 0, scale: 0.95 },
        {
          x: 0,
          opacity: 1,
          scale: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: mapRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );
    }
  }, { scope: containerRef });

  return (
    <section
      ref={containerRef}
      id="contact"
      className="py-24 md:py-32 bg-warm-white border-b border-cream/35 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* Info Column (Left) */}
        <div ref={infoRef} className="lg:col-span-5 flex flex-col space-y-8">
          <div>
            <span className="text-olive text-xs md:text-sm font-semibold tracking-[0.3em] uppercase block mb-3">
              Visit Us
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-charcoal font-bold leading-tight">
              Get In Touch
            </h2>
          </div>

          <div className="h-[2px] w-20 bg-walnut" />

          {/* Contact Details List */}
          <div className="flex flex-col space-y-6">
            
            {/* Address */}
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 rounded-full bg-cream/50 flex items-center justify-center text-walnut shrink-0 border border-cream">
                <MapPin size={20} />
              </div>
              <div>
                <h4 className="font-serif text-lg font-bold text-charcoal mb-1">Our Location</h4>
                <p className="font-sans text-sm text-charcoal/80 font-light">
                  Pavstos Buzand 3/1, Yerevan, Armenia
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 rounded-full bg-cream/50 flex items-center justify-center text-walnut shrink-0 border border-cream">
                <Phone size={20} />
              </div>
              <div>
                <h4 className="font-serif text-lg font-bold text-charcoal mb-1">Phone Number</h4>
                <a
                  href="tel:+37495820810"
                  className="font-sans text-sm text-charcoal/80 hover:text-walnut font-light transition-colors duration-300"
                >
                  +374 95 820810
                </a>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 rounded-full bg-cream/50 flex items-center justify-center text-walnut shrink-0 border border-cream">
                <Mail size={20} />
              </div>
              <div>
                <h4 className="font-serif text-lg font-bold text-charcoal mb-1">Email Address</h4>
                <a
                  href="mailto:masoorcafe@gmail.com"
                  className="font-sans text-sm text-charcoal/80 hover:text-walnut font-light transition-colors duration-300"
                >
                  masoorcafe@gmail.com
                </a>
              </div>
            </div>

            {/* Working Hours */}
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 rounded-full bg-cream/50 flex items-center justify-center text-walnut shrink-0 border border-cream">
                <Clock size={20} />
              </div>
              <div>
                <h4 className="font-serif text-lg font-bold text-charcoal mb-1">Working Hours</h4>
                <p className="font-sans text-sm text-charcoal/80 font-light">
                  Monday - Sunday: 09:00 AM - 11:00 PM
                </p>
              </div>
            </div>

          </div>

          {/* Social Icons Links */}
          <div className="flex items-center space-x-4 pt-4 border-t border-cream/50">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-cream/30 hover:bg-walnut hover:text-warm-white flex items-center justify-center text-charcoal transition-all duration-300 border border-cream/60 shadow-sm"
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
              className="w-10 h-10 rounded-full bg-cream/30 hover:bg-walnut hover:text-warm-white flex items-center justify-center text-charcoal transition-all duration-300 border border-cream/60 shadow-sm"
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

        {/* Map Column (Right) */}
        <div
          ref={mapRef}
          className="lg:col-span-7 w-full aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-cream relative bg-cream/20"
        >
          {/* Custom Google Maps Embed Frame */}
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3048.169726207865!2d44.510344576579294!3d40.17833077145781!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x406abcf87b29a25b%3A0xeefdc5d6e27fb18a!2s3%20Pavstos%20Buzand%20St%2C%20Yerevan%200010!5e0!3m2!1sen!2sam!4v1710000000000!5m2!1sen!2sam"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Masoor Restaurant Google Map Location"
            className="w-full h-full filter saturate-[0.8] hover:saturate-100 transition-all duration-500"
          ></iframe>
        </div>

      </div>
    </section>
  );
}
