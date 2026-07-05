"use client";

import { useState, useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Calendar, Clock, Users, Phone, User, MessageSquare, CheckCircle } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function ReservationForm() {
  const containerRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    guests: "2",
    date: "",
    time: "",
    message: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  // GSAP: Initial load reveal for the section
  useGSAP(() => {
    if (!containerRef.current) return;

    const items = containerRef.current.querySelectorAll(".reveal-item");
    gsap.fromTo(
      items,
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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simulate API call and animate success state
    setIsSubmitted(true);

    setTimeout(() => {
      if (successRef.current) {
        gsap.fromTo(
          successRef.current,
          { scale: 0.8, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.8, ease: "back.out(1.7)" }
        );
      }
    }, 50);
  };

  const handleReset = () => {
    setFormData({
      name: "",
      phone: "",
      guests: "2",
      date: "",
      time: "",
      message: "",
    });
    setIsSubmitted(false);
  };

  return (
    <section
      ref={containerRef}
      id="reservations"
      className="py-24 md:py-32 bg-warm-white border-b border-cream/30 overflow-hidden"
    >
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="reveal-item text-center max-w-2xl mx-auto mb-16">
          <span className="text-olive text-xs md:text-sm font-semibold tracking-[0.3em] uppercase block mb-3">
            Book a Table
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-charcoal font-bold mb-6">
            Make A Reservation
          </h2>
          <p className="font-sans text-charcoal/70 font-light leading-relaxed">
            Secure your table on our cozy terrace or elegant main lounge. We look forward to welcoming you to Masoor.
          </p>
        </div>

        {/* Form Container */}
        <div className="reveal-item bg-cream/15 p-8 md:p-12 rounded-3xl border border-cream shadow-xl relative overflow-hidden">
          
          {/* Decorative Corner Lines */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-walnut/30 rounded-tl-2xl pointer-events-none" />
          <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-walnut/30 rounded-tr-2xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-walnut/30 rounded-bl-2xl pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-walnut/30 rounded-br-2xl pointer-events-none" />

          {!isSubmitted ? (
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-8">
              
              {/* Inputs Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                
                {/* Name */}
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/40">
                    <User size={18} />
                  </span>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Full Name"
                    className="w-full pl-12 pr-4 py-4 rounded-xl border border-cream bg-warm-white text-charcoal placeholder-charcoal/40 focus:border-walnut focus:outline-none transition-colors duration-300 font-sans text-sm"
                  />
                </div>

                {/* Phone */}
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/40">
                    <Phone size={18} />
                  </span>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Phone Number (e.g. +374 95 820810)"
                    className="w-full pl-12 pr-4 py-4 rounded-xl border border-cream bg-warm-white text-charcoal placeholder-charcoal/40 focus:border-walnut focus:outline-none transition-colors duration-300 font-sans text-sm"
                  />
                </div>

                {/* Guests Select */}
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/40">
                    <Users size={18} />
                  </span>
                  <select
                    name="guests"
                    value={formData.guests}
                    onChange={handleInputChange}
                    className="w-full pl-12 pr-4 py-4 rounded-xl border border-cream bg-warm-white text-charcoal/80 focus:border-walnut focus:outline-none transition-colors duration-300 font-sans text-sm appearance-none cursor-pointer"
                  >
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="3">3 Guests</option>
                    <option value="4">4 Guests</option>
                    <option value="5">5 Guests</option>
                    <option value="6">6+ Guests</option>
                  </select>
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-charcoal/40">
                    ▼
                  </span>
                </div>

                {/* Date */}
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/40">
                    <Calendar size={18} />
                  </span>
                  <input
                    type="date"
                    name="date"
                    required
                    value={formData.date}
                    onChange={handleInputChange}
                    className="w-full pl-12 pr-4 py-4 rounded-xl border border-cream bg-warm-white text-charcoal/80 focus:border-walnut focus:outline-none transition-colors duration-300 font-sans text-sm cursor-pointer"
                  />
                </div>

                {/* Time */}
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/40">
                    <Clock size={18} />
                  </span>
                  <input
                    type="time"
                    name="time"
                    required
                    value={formData.time}
                    onChange={handleInputChange}
                    className="w-full pl-12 pr-4 py-4 rounded-xl border border-cream bg-warm-white text-charcoal/80 focus:border-walnut focus:outline-none transition-colors duration-300 font-sans text-sm cursor-pointer"
                  />
                </div>

                {/* Message */}
                <div className="relative md:col-span-2">
                  <span className="absolute left-4 top-4 text-charcoal/40">
                    <MessageSquare size={18} />
                  </span>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Special Requests (Optional)"
                    rows={4}
                    className="w-full pl-12 pr-4 py-4 rounded-xl border border-cream bg-warm-white text-charcoal placeholder-charcoal/40 focus:border-walnut focus:outline-none transition-colors duration-300 font-sans text-sm resize-none"
                  />
                </div>

              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-walnut hover:bg-olive text-warm-white py-4 rounded-xl font-serif text-base tracking-widest uppercase transition-colors duration-500 shadow-lg transform hover:-translate-y-0.5"
              >
                Confirm Reservation
              </button>

            </form>
          ) : (
            /* Animated Success State */
            <div
              ref={successRef}
              className="flex flex-col items-center text-center py-10 space-y-6"
            >
              <div className="w-20 h-20 bg-olive/10 text-olive rounded-full flex items-center justify-center border border-olive shadow-md">
                <CheckCircle size={40} className="stroke-2" />
              </div>
              <div className="space-y-2">
                <h3 className="font-serif text-3xl text-charcoal font-bold">
                  Table Reserved Successfully!
                </h3>
                <p className="font-sans text-sm text-charcoal/70 max-w-md mx-auto leading-relaxed">
                  Thank you, <strong className="text-walnut">{formData.name}</strong>. Your reservation for{" "}
                  <strong className="text-walnut">{formData.guests} guests</strong> on{" "}
                  <strong className="text-walnut">{formData.date}</strong> at{" "}
                  <strong className="text-walnut">{formData.time}</strong> is confirmed. We will text you a confirmation code shortly.
                </p>
              </div>

              <button
                onClick={handleReset}
                className="border border-walnut text-walnut hover:bg-walnut hover:text-warm-white px-8 py-3 rounded-full font-serif text-sm tracking-widest transition-all duration-300"
              >
                Book Another Table
              </button>
            </div>
          )}

        </div>

      </div>
    </section>
  );
}
